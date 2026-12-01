'use client';

import React, { useState, useTransition } from 'react';
import { submitBookingConsultation, BookingResponse } from '@/app/actions/booking';
import { CLINIC_CONTACT } from '@/lib/clinic';
import { CheckCircle2, PhoneCall, MessageSquare, ArrowRight, AlertCircle } from 'lucide-react';

export function QuickCallbackForm({
  concern,
  hindiConcern,
  locale,
}: {
  concern: string;
  hindiConcern?: string;
  locale: 'en' | 'hi';
}) {
  const isHi = locale === 'hi';
  const displayConcern = isHi && hindiConcern ? hindiConcern : concern;
  const [isPending, startTransition] = useTransition();
  const [response, setResponse] = useState<BookingResponse | null>(null);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const today = new Date().toLocaleDateString('en-CA');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();
    formData.set('fullName', fullName);
    formData.set('phoneNumber', phoneNumber);
    formData.set('preferredDate', today);
    formData.set('preferredSession', 'morning');
    formData.set('concern', displayConcern);
    formData.set('notes', `Quick surgical callback from ${displayConcern} page`);

    startTransition(async () => {
      const res = await submitBookingConsultation(null, formData);
      setResponse(res);
    });
  };

  if (response?.success && response.data) {
    const waDigits = CLINIC_CONTACT.whatsappNumber.replace(/\+/g, '');
    const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
      isHi
        ? `नमस्ते डॉ. गौरव शर्मा क्लिनिक, मैंने ${displayConcern} के लिए कॉलबैक अनुरोध (${response.data.bookingId}) भेजा है। नाम: ${response.data.fullName}, मोबाइल: ${response.data.phoneNumber}`
        : `Hello Dr. Gaurav Sharma Clinic, I requested a callback (${response.data.bookingId}) for ${displayConcern}. Name: ${response.data.fullName}, Phone: ${response.data.phoneNumber}`
    )}`;

    return (
      <div className="rounded-3xl bg-[#0F2744] text-white p-6 sm:p-8 shadow-md border border-[#1E4273]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[11px] font-mono font-bold text-[#38BDF8] uppercase tracking-wider">
                Reference #{response.data.bookingId}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                {isHi
                  ? 'कॉलबैक अनुरोध दर्ज हुआ — टीम शीघ्र संपर्क करेगी'
                  : 'Callback Request Captured — Team Will Contact You Soon'}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                {isHi
                  ? `${response.data.fullName} (${response.data.phoneNumber}) के लिए अनुरोध क्लिनिक डेस्क को भेज दिया गया है।`
                  : `Your request for ${response.data.fullName} (${response.data.phoneNumber}) has been sent to Dr. Sharma's clinic desk.`}
              </p>
            </div>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs sm:text-sm font-bold hover:bg-[#20bd5a] transition-colors shrink-0"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>{isHi ? 'व्हाट्सएप पुष्टि' : 'Confirm on WhatsApp'}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <section className="rounded-3xl bg-white border border-[#E2DBD0] p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0D7E8A]">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{isHi ? 'त्वरित सर्जिकल परामर्श कॉलबैक' : 'Fast Surgical Callback · All Agra & Nearby'}</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2744]">
            {isHi
              ? `${displayConcern} के लिए डॉक्टर की टीम से कॉल प्राप्त करें`
              : `Request a Slot for ${displayConcern}`}
          </h3>
          <p className="text-xs sm:text-sm text-[#566474]">
            {isHi
              ? 'अपना नाम और मोबाइल नंबर दर्ज करें — सिकंदरा, आगरा क्लिनिक डेस्क (OPD ₹500 | आयुष्मान PM-JAY व कैशलेस TPA) शीघ्र संपर्क करेगा।'
              : 'Enter your name and mobile number — our Sikandra, Agra desk (OPD ₹500 | Ayushman PM-JAY & Cashless TPA) will call you shortly.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[460px]">
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={isHi ? 'मरीज का नाम' : 'Patient Name'}
            aria-label={isHi ? 'मरीज का नाम' : 'Patient Name'}
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#D5DFEA] bg-[#FAF8F4] text-sm text-[#1A2530] focus:bg-white focus:border-[#0D7E8A] focus:outline-none"
          />
          <input
            type="tel"
            required
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder={isHi ? 'मोबाइल नंबर' : '10-digit Mobile'}
            aria-label={isHi ? 'मोबाइल नंबर' : 'Mobile Number'}
            className="sm:w-40 px-4 py-2.5 rounded-xl border border-[#D5DFEA] bg-[#FAF8F4] text-sm text-[#1A2530] focus:bg-white focus:border-[#0D7E8A] focus:outline-none"
          />
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D7E8A] hover:bg-[#095962] text-white text-sm font-bold transition-colors shrink-0 cursor-pointer disabled:opacity-60"
          >
            <span>{isPending ? (isHi ? 'भेजा जा रहा...' : 'Sending...') : isHi ? 'कॉल बुक करें' : 'Get Callback'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {response && !response.success && (
        <div className="mt-3 flex items-center gap-2 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{response.errors?.phoneNumber?.[0] || response.errors?.fullName?.[0] || response.message}</span>
        </div>
      )}
    </section>
  );
}
