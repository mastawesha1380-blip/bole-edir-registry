import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MemberRegistration, Language, AdminUser } from './types';
import { translations } from './translations';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  members: MemberRegistration[];
  addMember: (member: Omit<MemberRegistration, 'id' | 'registration_date'>) => void;
  updateMember: (id: string, member: Partial<MemberRegistration>) => void;
  deleteMember: (id: string) => void;
  admin: AdminUser | null;
  login: (email: string) => void;
  logout: () => void;
  t: (key: keyof typeof translations.en) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('appLanguage');
    return (saved as Language) || 'am';
  });

  const [members, setMembers] = useState<MemberRegistration[]>(() => {
    const saved = localStorage.getItem('members');
    return saved ? JSON.parse(saved) : [];
  });

  const [admin, setAdmin] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('admin');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('appLanguage', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    if (admin) {
      localStorage.setItem('admin', JSON.stringify(admin));
    } else {
      localStorage.removeItem('admin');
    }
  }, [admin]);

  const addMember = (memberData: Omit<MemberRegistration, 'id' | 'registration_date'>) => {
    const newMember: MemberRegistration = {
      ...memberData,
      id: crypto.randomUUID(),
      registration_date: new Date().toISOString(),
    };
    setMembers((prev) => [...prev, newMember]);
  };

  const updateMember = (id: string, updatedMember: Partial<MemberRegistration>) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updatedMember } : m))
    );
  };

  const deleteMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const login = (email: string) => {
    setAdmin({ id: 'admin-1', email });
  };

  const logout = () => {
    setAdmin(null);
  };

  const t = (key: keyof typeof translations.en): string => {
    return translations[language][key] || translations.en[key] || (key as string);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        members,
        addMember,
        updateMember,
        deleteMember,
        admin,
        login,
        logout,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};