"use client";

import { useState } from "react";

const EnquiryForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#001e3c] text-white p-8 rounded-lg text-center animate-in fade-in duration-500">
        <div className="w-16 h-16 bg-[#c5a059] rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold mb-2">Thank You!</h3>
        <p className="text-gray-400 text-sm">
          Our property experts will contact you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-[10px] font-bold underline tracking-widest uppercase hover:text-[#c5a059] transition-colors"
        >
          SEND ANOTHER ENQUIRY
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-xl">
      <h3 className="text-[#001e3c] font-black text-xl mb-6 font-outfit">
        Enquire About This Property
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Full Name
          </label>
          <input
            required
            type="text"
            placeholder="John Doe"
            className="w-full border-b border-gray-100 py-3 text-sm outline-none focus:border-[#001e3c] transition-colors"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Email Address
          </label>
          <input
            required
            type="email"
            placeholder="john@example.com"
            className="w-full border-b border-gray-100 py-3 text-sm outline-none focus:border-[#001e3c] transition-colors"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Phone Number
          </label>
          <input
            required
            type="tel"
            placeholder="+971 50 123 4567"
            className="w-full border-b border-gray-100 py-3 text-sm outline-none focus:border-[#001e3c] transition-colors"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Message
          </label>
          <textarea
            rows={3}
            placeholder="I am interested in this property..."
            className="w-full border-b border-gray-100 py-3 text-sm outline-none focus:border-[#001e3c] transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="btn-primary w-full tracking-[0.2em] text-xs font-black py-5"
        >
          SEND ENQUIRY
        </button>

        <p className="text-[9px] text-gray-400 leading-relaxed text-center">
          By clicking Send Enquiry, you agree to our{" "}
          <span className="underline cursor-pointer">Terms of Use</span> and{" "}
          <span className="underline cursor-pointer">Privacy Policy</span>.
        </p>
      </form>
    </div>
  );
};

export default EnquiryForm;
