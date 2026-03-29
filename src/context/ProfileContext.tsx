import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  role: string;
  interests: string[];
  experienceLevel: string;
  goals: string[];
  contentPreference: string[];
  completeness: number;
  
  // Detailed Terminal Data
  netWorth: string;
  riskTolerance: string;
  portfolio: {
    stocks: { symbol: string, shares: number, avgPrice: number, currentPrice: number }[];
    mutualFunds: { name: string, units: number, nav: number }[];
    cash: number;
  };
  preferredSectors: string[];
  investmentHorizon: string;
}

interface ProfileContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  resetProfile: () => void;
}

const defaultProfile: UserProfile = {
  role: '',
  interests: [],
  experienceLevel: '',
  goals: [],
  contentPreference: [],
  completeness: 0,
  netWorth: '',
  riskTolerance: '',
  portfolio: {
    stocks: [],
    mutualFunds: [],
    cash: 0,
  },
  preferredSectors: [],
  investmentHorizon: '',
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('et_user_profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  useEffect(() => {
    localStorage.setItem('et_user_profile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => {
      const newProfile = { ...prev, ...updates };
      
      // Calculate completeness
      let filledFields = 0;
      const totalFields = 5; // role, interests, experience, goals, content
      if (newProfile.role) filledFields++;
      if (newProfile.interests.length > 0) filledFields++;
      if (newProfile.experienceLevel) filledFields++;
      if (newProfile.goals.length > 0) filledFields++;
      if (newProfile.contentPreference.length > 0) filledFields++;
      
      newProfile.completeness = Math.round((filledFields / totalFields) * 100);
      
      return newProfile;
    });
  };

  const resetProfile = () => {
    setProfile(defaultProfile);
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile, resetProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}
