import React from 'react';
import { ShieldAlert } from 'lucide-react';

const DisclaimerPolicy = () => {
  return (
    <div className="bg-[#082f49] text-slate-100 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0c4a6e]/90 border-2 border-[#0284c7]/40 shadow-2xl space-y-6">
          <div className="flex items-center gap-4 border-b border-[#0284c7]/30 pb-6">
            <div className="w-12 h-12 rounded-xl bg-[#0284c7] border border-sky-300/40 flex items-center justify-center text-white shrink-0">
              <ShieldAlert size={26} />
            </div>
            <div>
              <span className="text-xs font-black text-sky-300 uppercase tracking-widest">Legal Information</span>
              <h1 className="text-3xl sm:text-4xl font-black text-white font-heading">Disclaimer Policy</h1>
            </div>
          </div>

          <div className="space-y-5 text-slate-100 text-base sm:text-lg leading-relaxed font-medium">
            <p>
              Consultmedicolegal provides independent forensic medical opinions, medico-legal consultation, medical record analysis, second opinions, case reviews, and related professional services within the scope expressly agreed with the client. All opinions, observations, and conclusions are based on the documents, records, photographs, information, and other materials made available for review, together with the professional knowledge and independent judgment of the consulting forensic medical expert. Unless specifically agreed in writing, the consultancy does not include physical examination, autopsy, scene inspection, laboratory investigation, independent verification of all submitted records, or legal representation.
            </p>
            <p>
              The opinions provided are professional medical assessments and are not a guarantee of any judicial, legal, insurance, disciplinary, or administrative outcome. They should not be interpreted as legal advice or as a substitute for advice from a qualified advocate. The consultancy does not ordinarily provide emergency medical treatment or continuing clinical care. A document-based opinion may not establish a treating doctor–patient relationship; however, nothing in this disclaimer excludes any professional duty or liability arising under applicable law or from the actual services provided.
            </p>
            <p>
              Opinions may require reconsideration if additional records, new evidence, or corrected information become available. Clients are responsible for providing complete, accurate, and lawfully obtained information.
            </p>
            <p>
              Consultmedicolegal reserves the right to define the scope of each assignment and decline matters outside its professional competence or lawful remit. All services are subject to applicable Indian laws and professional standards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerPolicy;
