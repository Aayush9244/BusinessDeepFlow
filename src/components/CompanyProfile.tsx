import { BadgeCheck, MapPin, Package, Building2, Users, Award } from 'lucide-react';
import type { Company } from '../types';

interface Props {
  company: Company;
}

export default function CompanyProfile({ company }: Props) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-navy-900 text-teal-400 flex items-center justify-center text-2xl font-bold">
            {company.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-900">{company.name}</h2>
            <p className="text-sm text-navy-500 flex flex-wrap gap-x-4 gap-y-1 mt-1">
              <span className="flex items-center gap-1">
                <MapPin size={14} /> {company.city}, {company.state}
              </span>
              <span className="flex items-center gap-1">
                <Building2 size={14} /> {company.industry}
              </span>
            </p>
          </div>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2 text-navy-600">
            <Users size={16} className="text-teal-600" />
            {company.employees} employees
          </div>
          <div className="flex items-center gap-2 text-navy-600">
            <Package size={16} className="text-teal-600" />
            {company.years_active} years active
          </div>
        </div>
      </div>

      <section>
        <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wide flex items-center gap-2 mb-3">
          <Award size={16} className="text-teal-600" /> Certifications
        </h3>
        {company.certifications.length === 0 ? (
          <p className="text-sm text-navy-400 italic">No certifications listed</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {company.certifications.map((cert) => (
              <span
                key={cert}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-medium border border-teal-200"
              >
                <BadgeCheck size={14} /> {cert}
              </span>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wide mb-3">What they offer</h3>
        <div className="space-y-3">
          {company.offers.map((offer, i) => (
            <div key={i} className="bg-navy-50 rounded-lg p-4 border border-navy-100">
              <p className="font-medium text-navy-900">{offer.title}</p>
              <p className="text-sm text-navy-600 mt-1">{offer.description}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-xs text-navy-500">
                {offer.min_order && <span>Min. order: {offer.min_order}</span>}
                {offer.price_inr_per_unit && (
                  <span>
                    Price: ₹{offer.price_inr_per_unit[0]}–₹{offer.price_inr_per_unit[1]} / unit
                  </span>
                )}
                {offer.price_inr_per_vehicle_per_month && (
                  <span>
                    Price: ₹{offer.price_inr_per_vehicle_per_month[0]}–₹
                    {offer.price_inr_per_vehicle_per_month[1]} / vehicle / month
                  </span>
                )}
                {offer.regions_served && <span>Regions: {offer.regions_served.join(', ')}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-navy-700 uppercase tracking-wide mb-3">What they need</h3>
        {company.needs.length === 0 ? (
          <p className="text-sm text-navy-400 italic">No active requirements</p>
        ) : (
          <div className="space-y-3">
            {company.needs.map((need, i) => (
              <div key={i} className="bg-white rounded-lg p-4 border border-navy-100 shadow-sm">
                <p className="font-medium text-navy-900">{need.title}</p>
                <p className="text-sm text-navy-600 mt-1">{need.description}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-xs text-navy-500">
                  {need.quantity && <span>Quantity: {need.quantity}</span>}
                  {need.budget_inr_per_unit && (
                    <span>Budget: ₹{need.budget_inr_per_unit[0]}–₹{need.budget_inr_per_unit[1]} / unit</span>
                  )}
                  {need.budget_inr_per_month && (
                    <span>Budget: ₹{need.budget_inr_per_month[0]}–₹{need.budget_inr_per_month[1]} / month</span>
                  )}
                  {need.budget_inr && (
                    <span>Budget: ₹{(need.budget_inr[0] / 100000).toFixed(1)}L–₹{(need.budget_inr[1] / 100000).toFixed(1)}L</span>
                  )}
                  {need.delivery_region && <span>Delivery: {need.delivery_region}</span>}
                  {need.required_certifications && need.required_certifications.length > 0 && (
                    <span>Requires: {need.required_certifications.join(', ')}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
