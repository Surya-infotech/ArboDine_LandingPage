export const DEFAULT_COMPANY_CONTACT = {
  entityName: 'ARBORDY BUSINESS SOLUTIONS LLP',
  email: 'info@arbodine.com',
  phone: '+91 8987190223',
  address: 'Raghavendra Warehouse, Godown No 4, GAT Number 265, Kute Farm, Maher Sanstha Road, Manjri Khurd, Awalwadi',
  city: 'Pune',
  state: 'Maharashtra',
  country: 'India',
  postalCode: '412307',
};

/**
 * Resolves company entity, support contacts, and formatted address/jurisdiction
 * from live Admin general settings with client defaults as fallbacks.
 */
export const resolveCompanyContact = (generalSetting = {}) => {
  const entityName = generalSetting.maintainedby || DEFAULT_COMPANY_CONTACT.entityName;
  const email = generalSetting.email || DEFAULT_COMPANY_CONTACT.email;
  const phone = generalSetting.phone || DEFAULT_COMPANY_CONTACT.phone;
  const address = generalSetting.address || DEFAULT_COMPANY_CONTACT.address;
  const city = generalSetting.cityname || DEFAULT_COMPANY_CONTACT.city;
  const state = generalSetting.statename || DEFAULT_COMPANY_CONTACT.state;
  const country = generalSetting.countryname || DEFAULT_COMPANY_CONTACT.country;
  const postalCode = generalSetting.postalcode || DEFAULT_COMPANY_CONTACT.postalCode;

  const fullAddress = [address, city, state, country, postalCode].filter(Boolean).join(', ');
  const regionLabel = [city, state, country].filter(Boolean).join(', ');

  return {
    entityName,
    email,
    phone,
    address,
    city,
    state,
    country,
    postalCode,
    fullAddress,
    regionLabel,
  };
};
