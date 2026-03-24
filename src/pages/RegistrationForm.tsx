import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { CheckCircle2, Languages, UserPlus, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const categories = ['Category A', 'Category B', 'Category C'];

export const RegistrationForm: React.FC = () => {
  const { t, language, setLanguage, addMember, members } = useAppContext();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    website_name: '',
    full_name: '',
    phone_number: '',
    father_name: '',
    mother_name: '',
    spouse_name: '',
    spouse_mother_name: '',
    spouse_father_name: '',
    children_count: 0,
    category: categories[0],
    confirmed: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.website_name) newErrors.website_name = t('mandatoryField');
    if (!formData.full_name) newErrors.full_name = t('mandatoryField');
    if (!formData.phone_number) newErrors.phone_number = t('mandatoryField');
    if (!formData.father_name) newErrors.father_name = t('mandatoryField');
    if (!formData.mother_name) newErrors.mother_name = t('mandatoryField');
    if (!formData.confirmed) newErrors.confirmed = t('mandatoryField');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      addMember(formData);
      setSubmitted(true);
      toast.success(t('successMessage'));
    } else {
      toast.error('Please fill all mandatory fields');
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'am' : 'en');
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/47f7f6e4-8583-4ea9-a91c-d0d131bd67b8/background-image-f745cd0a-1774375605511.webp')] bg-cover bg-center" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 text-center relative z-10 border border-white/50"
        >
          <div className="mb-6 flex justify-center">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">{t('successMessage')}</h2>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                website_name: '',
                full_name: '',
                phone_number: '',
                father_name: '',
                mother_name: '',
                spouse_name: '',
                spouse_mother_name: '',
                spouse_father_name: '',
                children_count: 0,
                category: categories[0],
                confirmed: false,
              });
            }}
            className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            {t('register')}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/47f7f6e4-8583-4ea9-a91c-d0d131bd67b8/background-image-f745cd0a-1774375605511.webp')] bg-cover bg-center" />
      
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg hidden sm:inline">{t('registrationForm')}</span>
            <div className="ml-2 flex items-center gap-1.5 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-bold text-indigo-700">{members.length}</span>
            </div>
          </div>
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white/50 hover:bg-white text-slate-700 font-semibold text-sm transition-all"
          >
            <Languages className="w-4 h-4" />
            {language === 'en' ? 'አማርኛ' : 'English'}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-8 pb-12 relative z-10">
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit} 
          className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white p-6 md:p-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* Website Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t('websiteName')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.website_name}
                onChange={(e) => setFormData({ ...formData, website_name: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border-2 ${errors.website_name ? 'border-red-500 bg-red-50' : 'border-slate-100 bg-slate-50/50'} focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium`}
                placeholder={t('websiteName')}
              />
              {errors.website_name && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.website_name}</p>}
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t('fullName')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border-2 ${errors.full_name ? 'border-red-500 bg-red-50' : 'border-slate-100 bg-slate-50/50'} focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium`}
                placeholder={t('fullName')}
              />
              {errors.full_name && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.full_name}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t('phoneNumber')} <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.phone_number}
                onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border-2 ${errors.phone_number ? 'border-red-500 bg-red-50' : 'border-slate-100 bg-slate-50/50'} focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium`}
                placeholder="+251..."
              />
              {errors.phone_number && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.phone_number}</p>}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t('category')} <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium appearance-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Father's Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t('fatherName')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.father_name}
                onChange={(e) => setFormData({ ...formData, father_name: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border-2 ${errors.father_name ? 'border-red-500 bg-red-50' : 'border-slate-100 bg-slate-50/50'} focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium`}
                placeholder={t('fatherName')}
              />
              {errors.father_name && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.father_name}</p>}
            </div>

            {/* Mother's Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t('motherName')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.mother_name}
                onChange={(e) => setFormData({ ...formData, mother_name: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border-2 ${errors.mother_name ? 'border-red-500 bg-red-50' : 'border-slate-100 bg-slate-50/50'} focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium`}
                placeholder={t('motherName')}
              />
              {errors.mother_name && <p className="mt-1 text-xs text-red-500 font-semibold">{errors.mother_name}</p>}
            </div>

            {/* Children Count */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t('childrenCount')}
              </label>
              <input
                type="number"
                min="0"
                max="20"
                value={formData.children_count}
                onChange={(e) => setFormData({ ...formData, children_count: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium"
              />
            </div>

            <div className="md:col-span-2 mt-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-slate-100" />
                <h3 className="text-lg font-bold text-slate-800 flex-shrink-0">{t('spouseName')} (Optional)</h3>
                <div className="flex-1 h-px bg-slate-100" />
              </div>
            </div>

            {/* Spouse Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">{t('spouseName')}</label>
              <input
                type="text"
                value={formData.spouse_name}
                onChange={(e) => setFormData({ ...formData, spouse_name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium"
              />
            </div>

            {/* Spouse Father Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">{t('spouseFatherName')}</label>
              <input
                type="text"
                value={formData.spouse_father_name}
                onChange={(e) => setFormData({ ...formData, spouse_father_name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium"
              />
            </div>

            {/* Spouse Mother Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">{t('spouseMotherName')}</label>
              <input
                type="text"
                value={formData.spouse_mother_name}
                onChange={(e) => setFormData({ ...formData, spouse_mother_name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all outline-none font-medium"
              />
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-100">
            <label className="flex items-start gap-4 cursor-pointer group bg-slate-50/50 p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all">
              <div className="relative flex items-center mt-0.5">
                <input
                  type="checkbox"
                  checked={formData.confirmed}
                  onChange={(e) => setFormData({ ...formData, confirmed: e.target.checked })}
                  className="w-6 h-6 rounded-lg border-2 border-slate-200 text-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all cursor-pointer"
                />
              </div>
              <span className={`text-sm font-semibold leading-relaxed ${errors.confirmed ? 'text-red-600' : 'text-slate-600'} group-hover:text-slate-900 transition-colors`}>
                {t('confirmLabel')}
              </span>
            </label>
            {errors.confirmed && <p className="mt-2 text-xs text-red-500 font-bold ml-2">{errors.confirmed}</p>}
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full mt-10 py-4.5 bg-indigo-600 text-white text-lg font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
          >
            {t('submit')}
          </motion.button>
        </motion.form>
      </main>
    </div>
  );
};