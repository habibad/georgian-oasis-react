import React from 'react'

const ContactSuccess = () => {
  return (
    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">
          <svg
            id="checkSvgRef"
            width="40"
            height="40"
            viewBox="0 0 100 100"
            className="text-green-600"
          >
            <circle
              cx="50"
              cy="50"
              r="36"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="228"
              strokeDashoffset="228"
            />
            <path
              d="M30 50 L45 65 L70 35"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="70"
              strokeDashoffset="70"
            />
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-green-800">Message Sent Successfully!</h4>
          <p className="text-green-700">Thank you for reaching out. We'll get back to you soon.</p>
        </div>
      </div>
    </div>
  );
};

export default ContactSuccess