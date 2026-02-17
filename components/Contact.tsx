
import React, { useState } from 'react';

interface ContactProps {
  onBack?: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBack }) => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    areaCode: 'US +1',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subjectLine = encodeURIComponent(`${form.subject || 'General Inquiry'} - EDC`);
    const bodyText = encodeURIComponent(
      `NEW WEBSITE CONTACT INQUIRY\n` +
      `============================\n\n` +
      `Name: ${form.firstName} ${form.lastName}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.areaCode} ${form.phone}\n` +
      `Subject: ${form.subject}\n\n` +
      `Message:\n${form.message}\n`
    );
    window.location.href = `mailto:spppl.in@gmail.com?subject=${subjectLine}&body=${bodyText}`;
  };

  return (
    <div className="h-full bg-white overflow-y-auto scrollbar-hide font-sans selection:bg-black selection:text-white">
      {/* Main Content Centered Container */}
      <div className="max-w-5xl mx-auto px-6 py-8 md:py-12">
        
        {/* Navigation */}
        <div className="flex items-center gap-2 mb-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[13px] text-black hover:opacity-50 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </button>
        </div>

        {/* Title */}
        <div className="mb-12">
          <h1 className="text-[14px] font-normal tracking-[0.4em] uppercase text-black">
            CONTACT US
          </h1>
        </div>

        {/* Info Section */}
        <div className="mb-16 space-y-6">
          <h2 className="text-[14px] font-bold text-black uppercase tracking-wider">Customer Service</h2>
          <div className="text-[13px] text-black leading-relaxed space-y-4 font-light">
            <p>Monday to Saturday 10am - 9pm EST :</p>
            <p className="underline underline-offset-4 decoration-gray-300 hover:decoration-black cursor-pointer transition-all">
              800-441-4488
            </p>
            <p>
              The answer to your question can certainly be found in the <span className="font-bold underline underline-offset-4 cursor-pointer">FAQs</span>
            </p>
            <p>You can also contact us outside public holidays:</p>
          </div>
          
          <div className="flex justify-end pt-4">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">* Required information</p>
          </div>
        </div>

        {/* Slim Centered Form */}
        <form onSubmit={handleSubmit} className="space-y-12">
          
          {/* Row 1: Names */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            <div className="relative group">
              <input 
                required
                type="text"
                value={form.firstName}
                onChange={(e) => setForm({...form, firstName: e.target.value})}
                className="w-full bg-transparent border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors text-[13px] font-light placeholder:text-gray-400"
                placeholder="First name *"
              />
            </div>
            <div className="relative group">
              <input 
                required
                type="text"
                value={form.lastName}
                onChange={(e) => setForm({...form, lastName: e.target.value})}
                className="w-full bg-transparent border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors text-[13px] font-light placeholder:text-gray-400"
                placeholder="Last name *"
              />
            </div>
          </div>

          {/* Row 2: Email */}
          <div className="space-y-2">
            <input 
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              className="w-full bg-transparent border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors text-[13px] font-light placeholder:text-gray-400"
              placeholder="E-mail *"
            />
            <p className="text-[10px] text-gray-400 italic">Expected format: yourname@domain.com</p>
          </div>

          {/* Row 3: Phone */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12 items-end">
            <div className="md:col-span-3 relative border-b border-gray-200 group">
              <label className="text-[9px] text-gray-400 block mb-1">Area code *</label>
              <div className="flex items-center gap-3 py-1 cursor-pointer">
                 <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-4 h-2.5 grayscale opacity-50" />
                 <select 
                  value={form.areaCode}
                  onChange={(e) => setForm({...form, areaCode: e.target.value})}
                  className="bg-transparent text-[13px] font-light focus:outline-none appearance-none cursor-pointer w-full"
                 >
                   <option value="US +1">US +1</option>
                   <option value="IN +91">IN +91</option>
                   <option value="AE +971">AE +971</option>
                 </select>
                 <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <div className="md:col-span-9 space-y-2">
              <input 
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({...form, phone: e.target.value})}
                className="w-full bg-transparent border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors text-[13px] font-light placeholder:text-gray-400"
                placeholder="Telephone number *"
              />
              <p className="text-[10px] text-gray-400 italic">Expected format: phone number with 10 digits</p>
            </div>
          </div>

          {/* Row 4: Subject */}
          <div className="relative group border-b border-gray-200">
            <select 
              required
              value={form.subject}
              onChange={(e) => setForm({...form, subject: e.target.value})}
              className="w-full bg-transparent py-4 focus:outline-none text-[13px] font-light appearance-none cursor-pointer text-gray-400 focus:text-black transition-colors"
            >
              <option value="" disabled>Please select a subject *</option>
              <option value="General Information">General Information</option>
              <option value="Wedding Invitations">Wedding Invitations</option>
              <option value="Corporate Events">Corporate Events</option>
              <option value="Personalized Stationery">Personalized Stationery</option>
            </select>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Row 5: Message */}
          <div className="pt-4">
            <textarea 
              required
              rows={1}
              value={form.message}
              onChange={(e) => setForm({...form, message: e.target.value})}
              className="w-full bg-transparent border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors text-[13px] font-light placeholder:text-gray-400 resize-none min-h-[40px] overflow-hidden"
              placeholder="Your message *"
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'inherit';
                target.style.height = `${target.scrollHeight}px`;
              }}
            />
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 pt-12 pb-20">
            <div className="max-w-md">
              <p className="text-[11px] text-black leading-relaxed opacity-60 font-light">
                By sending your message, you agree to accept the General Terms and Conditions of Use and that your data will be processed in compliance with the Privacy Policy of EDC.
              </p>
            </div>
            <button 
              type="submit"
              className="w-full md:w-[240px] bg-black text-white py-4 text-[11px] uppercase tracking-[0.4em] font-medium hover:bg-gray-900 transition-all active:scale-[0.98] rounded-sm"
            >
              SEND
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Contact;
