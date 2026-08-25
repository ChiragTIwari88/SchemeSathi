import React, { useState } from 'react';
import { useUserJourney } from '../../context/UserJourneyContext';
import { partnerService } from '../../services/partnerService';
import { ChannelPartner } from '../../types/partner';
import { Modal } from '../common/Modal';
import { 
  MapPin, 
  ShieldCheck, 
  Phone, 
  Mail, 
  Clock, 
  Navigation, 
  Building2, 
  Check, 
  Filter, 
  Calendar,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const PartnerFinderPage: React.FC = () => {
  const { profile, selectedPartnerId, setSelectedPartnerId, setActiveView } = useUserJourney();
  const [selectedDistrict, setSelectedDistrict] = useState<string>(profile.district || 'Nashik');
  const [partnerTypeFilter, setPartnerTypeFilter] = useState<string>('All');
  const [selectedPartnerForModal, setSelectedPartnerForModal] = useState<ChannelPartner | null>(null);
  const [bookingSuccessToast, setBookingSuccessToast] = useState<string | null>(null);

  const districts = partnerService.getAvailableDistricts();
  const partners = partnerService.getPartners({
    district: selectedDistrict,
    partnerType: partnerTypeFilter as any,
    onlyAuthorized: true // Only verified authorized partners
  });

  const handleSelectPartner = (partner: ChannelPartner) => {
    setSelectedPartnerId(partner.id);
    setBookingSuccessToast(`Application channel assigned: ${partner.name}`);
    setTimeout(() => setBookingSuccessToast(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* Toast */}
      {bookingSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-navy-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500/50 animate-slide-up">
          <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
            <Check className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold">{bookingSuccessToast}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Authorized Government Channel
            </span>
            <span className="text-xs text-slate-500 font-medium">Zero Unofficial Agents</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            Find an Authorized Application Partner
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
            Locate verified State Channelising Agency (SCA) desks, Lead District Banks, and District Industries Centres near you in <strong className="text-navy-900">{profile.district}, {profile.state}</strong>.
          </p>
        </div>

        {/* Location & Type Selector */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase block">District</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-navy-900 focus:border-blue-600 focus:outline-hidden"
            >
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase block">Filter Type</label>
            <select
              value={partnerTypeFilter}
              onChange={(e) => setPartnerTypeFilter(e.target.value)}
              className="p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-hidden"
            >
              <option value="All">All Partner Types</option>
              <option value="State Channelising Agency (SCA)">SCA (MPBCDC)</option>
              <option value="Lead District Public Sector Bank">Lead Bank Office</option>
              <option value="District Industries Centre (DIC)">DIC Office</option>
              <option value="Common Service Centre (CSC) Seva Kendra">CSC Seva Kendra</option>
            </select>
          </div>
        </div>
      </div>

      {/* Interactive Map Style Visualizer */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-elevated border border-slate-800">
        
        {/* Visual Map Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                <Navigation className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Authorized Network: {selectedDistrict} Catchment</h3>
                <p className="text-xs text-slate-400">Showing {partners.length} verified physical facilitation centers</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-semibold">Live Regulatory Verification Active</span>
            </div>
          </div>

          {/* Simulated Location Pins Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {partners.map((p) => {
              const isSelected = selectedPartnerId === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedPartnerForModal(p)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-900/80 border-blue-400 shadow-lg ring-1 ring-blue-400'
                      : 'bg-slate-800/80 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-400 truncate max-w-[150px]">{p.partnerType.split('(')[0]}</span>
                    <span className="bg-slate-700 text-[10px] px-2 py-0.5 rounded-full text-slate-300 font-semibold">{p.distanceKm} km</span>
                  </div>
                  <div className="font-bold text-white text-xs mt-1 truncate">{p.name}</div>
                  <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-blue-400" />
                    <span className="truncate">{p.address}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Verified Partner Cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-navy-900">
          Verified Authorized Partner Centers ({partners.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partners.map((partner) => {
            const isSelected = selectedPartnerId === partner.id;

            return (
              <div
                key={partner.id}
                className={`bg-white rounded-3xl p-6 border-2 transition-all shadow-card hover:shadow-card-hover flex flex-col justify-between space-y-4 ${
                  isSelected ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  {/* Badge & Auth Code */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Authorized Partner</span>
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Code: <strong className="text-slate-700">{partner.authorizationCode}</strong>
                    </span>
                  </div>

                  <div>
                    <h4 className="font-black text-navy-900 text-lg">{partner.name}</h4>
                    <p className="text-xs text-blue-600 font-semibold mt-0.5">{partner.partnerType}</p>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{partner.address}</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 pt-1">
                      <span>Distance: <strong className="text-slate-800 font-semibold">{partner.distanceKm} km</strong></span>
                      <span>•</span>
                      <span>Verified: <strong className="text-slate-800 font-semibold">{partner.lastVerifiedDate}</strong></span>
                    </div>
                  </div>

                  {/* Nodal Officer Contact */}
                  <div className="flex items-center justify-between text-xs bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Designated Nodal Officer:</span>
                      <strong className="text-navy-900">{partner.contactPerson}</strong> ({partner.designation})
                    </div>
                    <a
                      href={`tel:${partner.phone}`}
                      className="bg-white hover:bg-slate-100 text-blue-700 font-semibold px-3 py-1.5 rounded-lg border border-blue-200 text-xs flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Call</span>
                    </a>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedPartnerForModal(partner)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
                  >
                    <span>View Details</span>
                  </button>

                  <button
                    onClick={() => handleSelectPartner(partner)}
                    className={`flex-1 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isSelected ? 'Assigned Center' : 'Select Partner'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Partner Details & Appointment Modal */}
      {selectedPartnerForModal && (
        <Modal
          isOpen={!!selectedPartnerForModal}
          onClose={() => setSelectedPartnerForModal(null)}
          title={selectedPartnerForModal.name}
          subtitle={`Statutory Authorization Code: ${selectedPartnerForModal.authorizationCode}`}
          maxWidth="xl"
        >
          <div className="space-y-5 text-xs sm:text-sm">
            
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <div>
                  <span className="font-bold text-emerald-900 block">Verified Government Facilitation Centre</span>
                  <span className="text-[11px] text-emerald-700">Audit Status: Active (August 2026)</span>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-600">{selectedPartnerForModal.distanceKm} km away</span>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-navy-900 uppercase text-xs">Services Provided at this Counter:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedPartnerForModal.servicesOffered.map((svc, idx) => (
                  <div key={idx} className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{svc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-500 block">Working Hours:</span>
                <strong className="text-slate-800">{selectedPartnerForModal.workingHours}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Helpdesk Email:</span>
                <strong className="text-slate-800">{selectedPartnerForModal.email}</strong>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(selectedPartnerForModal.name + ' ' + selectedPartnerForModal.address)}`}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 border border-slate-300"
              >
                <Navigation className="w-3.5 h-3.5 text-blue-600" />
                <span>Open in Google Maps</span>
              </a>

              <button
                onClick={() => {
                  handleSelectPartner(selectedPartnerForModal);
                  setSelectedPartnerForModal(null);
                  setActiveView('journey');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md"
              >
                <span>Confirm as My Application Partner</span>
              </button>
            </div>

          </div>
        </Modal>
      )}

    </div>
  );
};
