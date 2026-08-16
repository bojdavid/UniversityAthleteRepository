import * as React from 'react';
import { ShieldCheck, ClipboardCheck, GraduationCap } from 'lucide-react';

export const LandingOversight: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-[#002147] tracking-tight sm:text-4xl">
            Built for Institutional Integrity
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Engineered specifically to solve compliance, clearance, and data fragmentation across collegiate athletic administrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
            <div className="w-12 h-12 rounded-2xl bg-[#002147] text-white flex items-center justify-center mb-6 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#FFD700]" />
            </div>
            <h3 className="text-lg font-bold text-[#002147] mb-2">Verified Athlete Credentials</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every student athlete undergoes systematic profile verification, academic checks, and coaching authorization before competing.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
            <div className="w-12 h-12 rounded-2xl bg-[#002147] text-white flex items-center justify-center mb-6 shadow-sm">
              <ClipboardCheck className="w-6 h-6 text-[#FFD700]" />
            </div>
            <h3 className="text-lg font-bold text-[#002147] mb-2">Dynamic Registration Forms</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Coaches can author, deploy, and target custom screening forms with custom inputs, medical waivers, and automated notifications.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
            <div className="w-12 h-12 rounded-2xl bg-[#002147] text-white flex items-center justify-center mb-6 shadow-sm">
              <GraduationCap className="w-6 h-6 text-[#FFD700]" />
            </div>
            <h3 className="text-lg font-bold text-[#002147] mb-2">Institutional Transparency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Public sports directory with immutable records of collegiate accomplishments, NUGA participations, and varsity awards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
