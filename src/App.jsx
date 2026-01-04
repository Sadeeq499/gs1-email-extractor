import React, { useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';

export default function EmailExtractor() {
  const [inputText, setInputText] = useState('');
  const [emails, setEmails] = useState([]);
  const [copied, setCopied] = useState(false);

  const extractEmails = (text) => {
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const matches = text.match(emailRegex) || [];
    const uniqueEmails = [...new Set(matches)];
    return uniqueEmails;
  };

  const handleExtract = () => {
    const extracted = extractEmails(inputText);
    setEmails(extracted);
    setCopied(false);
  };

  const handleCopy = () => {
    const emailList = emails.join('\n');
    navigator.clipboard.writeText(emailList);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputText('');
    setEmails([]);
    setCopied(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Mail className="w-8 h-8 text-[#FF693A]" />
            <h1 className="text-3xl font-bold text-[#021F69]">GS1 Email Extractor</h1>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Paste your text with emails:
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full h-48 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF693A] focus:border-transparent resize-none"
                placeholder="Paste text containing emails here..."
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleExtract}
                className="flex-1 bg-[#FF693A] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#e55a2e] transition-colors"
              >
                Extract Emails
              </button>
              <button
                onClick={handleClear}
                className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {emails.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Found {emails.length} email{emails.length !== 1 ? 's' : ''}
              </h2>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 bg-[#021F69] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#031a52] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy All
                  </>
                )}
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
              <div className="space-y-2">
                {emails.map((email, index) => (
                  <div
                    key={index}
                    className="bg-white p-3 rounded border border-gray-200 font-mono text-sm text-gray-700"
                  >
                    {email}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}