import { ChannelPartner, PartnerType } from '../types/partner';
import { mockPartners } from '../data/mockPartners';

let dynamicPartners: ChannelPartner[] = [...mockPartners];

export const partnerService = {
  getAllPartners: (): ChannelPartner[] => {
    return [...dynamicPartners];
  },

  getPartners: (filters?: {
    district?: string;
    schemeId?: string;
    partnerType?: PartnerType | 'All';
    onlyAuthorized?: boolean;
  }): ChannelPartner[] => {
    let list = [...dynamicPartners];

    if (filters?.district && filters.district !== 'All') {
      list = list.filter(p => p.district.toLowerCase() === filters.district!.toLowerCase());
    }

    if (filters?.schemeId && filters.schemeId !== 'All') {
      list = list.filter(p => p.supportedSchemeIds.includes(filters.schemeId!));
    }

    if (filters?.partnerType && filters.partnerType !== 'All') {
      list = list.filter(p => p.partnerType === filters.partnerType);
    }

    if (filters?.onlyAuthorized) {
      list = list.filter(p => p.isAuthorized === true);
    }

    return list;
  },

  getPartnerById: (id: string): ChannelPartner | undefined => {
    return dynamicPartners.find(p => p.id === id);
  },

  getAvailableDistricts: (): string[] => {
    const districts = new Set(dynamicPartners.map(p => p.district));
    return Array.from(districts);
  },

  getAuthorizedCount: (): number => {
    return dynamicPartners.filter(p => p.isAuthorized).length;
  }
};
