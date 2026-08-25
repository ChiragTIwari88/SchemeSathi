export type PartnerType = 
  | 'State Channelising Agency (SCA)'
  | 'District Industries Centre (DIC)'
  | 'Lead District Public Sector Bank'
  | 'Khadi & Village Industries Board (KVIB)'
  | 'Common Service Centre (CSC) Seva Kendra'
  | 'Rural Self Employment Training Institute (RSETI)';

export interface ChannelPartner {
  id: string;
  name: string;
  partnerType: PartnerType;
  isAuthorized: boolean; // Verified in govt master database
  authorizationCode: string; // e.g. 'MAH-NSFDC-SCA-082'
  district: string;
  state: string;
  city: string;
  address: string;
  pincode: string;
  distanceKm: number;
  contactPerson: string;
  designation: string;
  phone: string;
  email: string;
  workingHours: string;
  supportedSchemeIds: string[];
  lastVerifiedDate: string; // e.g. 'August 2026'
  latitude: number;
  longitude: number;
  servicesOffered: string[];
}
