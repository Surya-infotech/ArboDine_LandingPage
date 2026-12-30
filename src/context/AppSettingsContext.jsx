import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_COMPANY_CONTACT } from '../utils/companyContact.js';

const AppSettingsContext = createContext(null);

const emptyGeneralSetting = {
  description: 'ArboDine is an all-in-one, cloud-based system to streamline multi-location restaurant operations.',
  email: DEFAULT_COMPANY_CONTACT.email,
  phone: DEFAULT_COMPANY_CONTACT.phone,
  version: '1.0.0',
  copyright: '@2026 All Rights reserved',
  maintainedby: DEFAULT_COMPANY_CONTACT.entityName,
  address: DEFAULT_COMPANY_CONTACT.address,
  cityname: DEFAULT_COMPANY_CONTACT.city,
  statename: DEFAULT_COMPANY_CONTACT.state,
  countryname: DEFAULT_COMPANY_CONTACT.country,
  postalcode: DEFAULT_COMPANY_CONTACT.postalCode,
  softwarename: 'ArboDine',
};

export const AppSettingsProvider = ({ children }) => {
  const backendPath = import.meta.env.VITE_BACKEND_URL;
  const softwareName = 'ArboDine';
  const [logoUrl, setLogoUrl] = useState('/logo.png');
  const [generalSetting, setGeneralSetting] = useState(emptyGeneralSetting);
  const [socialMedia, setSocialMedia] = useState([]);
  const primaryColor = '#9B4948';
  const secondaryColor = '#C6A15B';

  useEffect(() => {
    if (!backendPath) return;

    const fetchLandingPageSettings = async () => {
      try {
        const response = await fetch(`${backendPath}/System/GetGeneralSetting_landingpage`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', 'x-user': 'admin' },
        });
        const data = await response.json();
        if (!response.ok || !data) return;

        const gs = data?.generalSetting || {};
        const cleanGs = { ...gs, softwarename: 'ArboDine' };
        setGeneralSetting({ ...emptyGeneralSetting, ...cleanGs });
        setSocialMedia(Array.isArray(data?.socialMedia) ? data.socialMedia : []);
      } catch {
        /* keep defaults when API fails */
      }
    };

    fetchLandingPageSettings();
  }, [backendPath]);

  const value = useMemo(
    () => ({
      softwareName,
      logoUrl,
      generalSetting,
      socialMedia,
      primaryColor,
      secondaryColor,
      setLogoUrl,
    }),
    [logoUrl, generalSetting, socialMedia],
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
};

export const useAppSettings = () => {
  const ctx = useContext(AppSettingsContext);
  if (!ctx) throw new Error('useAppSettings must be used within AppSettingsProvider');
  return ctx;
};