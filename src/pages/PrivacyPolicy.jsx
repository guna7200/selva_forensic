import React from 'react';
import { Lock } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="bg-[#082f49] text-slate-100 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0c4a6e]/90 border-2 border-[#0284c7]/40 shadow-2xl space-y-6">
          <div className="flex items-center gap-4 border-b border-[#0284c7]/30 pb-6">
            <div className="w-12 h-12 rounded-xl bg-[#0284c7] border border-sky-300/40 flex items-center justify-center text-white shrink-0">
              <Lock size={26} />
            </div>
            <div>
              <span className="text-xs font-black text-sky-300 uppercase tracking-widest">Data Protection</span>
              <h1 className="text-3xl sm:text-4xl font-black text-white font-heading">Privacy Policy</h1>
            </div>
          </div>

          <div className="space-y-5 text-slate-100 text-base sm:text-lg leading-relaxed font-medium">
            <p>
              Consultmedicolegal is committed to protecting the privacy and confidentiality of individuals who approach the organisation for forensic medical opinions and medico-legal consultancy. The organisation may collect and process personal information, contact details, medical records, medico-legal documents, photographs, investigation reports, case histories, payment information, and related correspondence for purposes including client identification, assessment of requests, document review, preparation of expert opinions, communication, billing, record management, and compliance with legal and professional obligations.
            </p>
            <p>
              Such information will be used only for legitimate purposes connected with the requested services and will be accessed only by authorised persons who require it for those purposes. Consultmedicolegal will implement reasonable technical and organisational safeguards to protect information against unauthorised access, disclosure, alteration, loss, or misuse. Information will not be disclosed to unrelated third parties except with appropriate authorisation or where disclosure is required or permitted by applicable law, court order, or lawful authority.
            </p>
            <p>
              Information may be retained for periods necessary to fulfil the purpose for which it was collected and to meet applicable legal, professional, and record-retention requirements, after which it will be securely disposed of or anonymised where appropriate. Individuals may contact the organisation to request access to, correction of, or other action concerning their personal information, subject to applicable law and the rights of other persons.
            </p>
            <p>
              By submitting information, the sender confirms that they have the necessary authority or lawful basis to share it for the requested medico-legal purpose. Consultmedicolegal may update this policy when its services, information-handling practices, or applicable legal requirements change. Privacy-related enquiries may be directed to the official contact details published on this website.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
