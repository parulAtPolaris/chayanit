'use client';

import { useState } from 'react';
import { FaHeart, FaPaypal, FaCreditCard } from 'react-icons/fa';

export default function DonationSection() {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card'>('upi');

  const presetAmounts = [500, 1000, 2500, 5000, 10000, 25000];

  const handleDonate = () => {
    // In a real application, this would integrate with payment gateway
    alert(`Redirecting to ${selectedMethod === 'upi' ? 'UPI' : 'Razorpay'} payment gateway for ₹${amount}`);
  };

  return (
    <section id="donate" className="py-16 bg-orange-50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <FaHeart className="text-primary-500 text-5xl mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4 text-primary-600">Support CHAYANIT</h2>
          <p className="text-gray-700 mb-8 text-lg leading-relaxed">
            Your support helps us create more music, perform at more venues, and continue our mission of championing 
            neurodiversity and inclusion through the power of music. Every contribution makes a difference!
          </p>

          <div className="bg-white rounded-lg p-8 border border-orange-200 shadow-lg">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900">Choose Amount</h3>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset.toString())}
                  className={`py-3 px-4 rounded-lg border-2 transition-all font-medium ${
                    amount === preset.toString()
                      ? 'border-primary-500 bg-primary-50 text-primary-600'
                      : 'border-gray-300 text-gray-700 hover:border-primary-400 hover:bg-orange-50'
                  }`}
                >
                  ₹{preset}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label htmlFor="customAmount" className="block text-sm font-medium text-gray-700 mb-2">
                Or enter custom amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  id="customAmount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  min="1"
                  className="w-full pl-8 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">Payment Method</label>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setSelectedMethod('upi')}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all font-medium ${
                    selectedMethod === 'upi'
                      ? 'border-primary-500 bg-primary-50 text-primary-600'
                      : 'border-gray-300 text-gray-700 hover:border-primary-400 hover:bg-orange-50'
                  }`}
                >
                  <FaPaypal size={24} />
                  <span>UPI</span>
                </button>
                <button
                  onClick={() => setSelectedMethod('card')}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all font-medium ${
                    selectedMethod === 'card'
                      ? 'border-primary-500 bg-primary-50 text-primary-600'
                      : 'border-gray-300 text-gray-700 hover:border-primary-400 hover:bg-orange-50'
                  }`}
                >
                  <FaCreditCard size={24} />
                  <span>Card/Net Banking</span>
                </button>
              </div>
            </div>

            <button
              onClick={handleDonate}
              disabled={!amount || parseFloat(amount) <= 0}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
            >
              <FaHeart />
              <span>Donate ₹{amount || '0'}</span>
            </button>

            <p className="text-xs text-gray-600 mt-4">
              Secure payment processing. All donations are processed securely.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

