import { useState } from 'react';
import { CreditCard, CheckCircle2, Users } from 'lucide-react';

type FeeItem = {
  category: string;
  fee: number;
  currency: 'INR' | 'USD';
};

function Registration() {
  const [formData, setFormData] = useState({
    category: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    affiliation: '',
    designation: '',
    address: '',
    dietary: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const feeStructure: FeeItem[] = [
    { category: 'IIT Roorkee students, research scholars & faculties', fee: 500, currency: 'INR' },
    { category: 'Students, research scholars & post-docs from other institutions', fee: 2000, currency: 'INR' },
    { category: 'Faculty from other institutions', fee: 3000, currency: 'INR' },
    { category: 'Industry participants & others from India', fee: 5000, currency: 'INR' },
    { category: 'International participants from SAARC countries', fee: 60, currency: 'USD' },
    { category: 'International participants', fee: 100, currency: 'USD' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const selectedFee = feeStructure.find((f) => f.category === formData.category);
  const getCurrencySymbol = (currency: 'INR' | 'USD') => (currency === 'USD' ? '$' : '₹');

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Users className="mx-auto mb-4" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Registration</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Secure your spot at the workshop on climate change and resilient infrastructure
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Registration Fee Structure</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-6"></div>
            <p className="text-gray-600">
              Registration fees are in <span className="font-semibold">Indian Rupees (INR)</span> for participants from India
              and in <span className="font-semibold">US Dollars (USD)</span> for international participants.
            </p>
          </div>

          {/* Fee cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {feeStructure.map((item, index) => {
              const symbol = getCurrencySymbol(item.currency);
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-900"
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-900">{symbol}</span>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3 min-h-[60px]">
                      {item.category}
                    </h3>
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-3xl font-bold text-blue-900">
                        {symbol}
                        {item.fee}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        per participant ({item.currency})
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Registration includes */}
          <div className="bg-blue-50 border-l-4 border-blue-900 p-6 rounded-r-lg mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Registration Includes</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Access to all technical sessions</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Workshop materials and proceedings</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Lunch and refreshments</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Certificate of participation</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Networking opportunities</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Access to poster sessions</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Registration form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Registration Form</h2>

            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="mx-auto text-green-600 mb-4" size={64} />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                <p className="text-gray-600 mb-6">
                  Thank you for registering. You will receive a confirmation email with payment details shortly.
                </p>
                {selectedFee && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-md mx-auto">
                    <p className="text-sm text-gray-700 mb-2">Registration Fee:</p>
                    <p className="text-3xl font-bold text-blue-900">
                      {getCurrencySymbol(selectedFee.currency)}
                      {selectedFee.fee} ({selectedFee.currency})
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Participant Category *
                  </label>
                  <select
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select your category</option>
                    {feeStructure.map((item, index) => (
                      <option key={index} value={item.category}>
                        {item.category} - {getCurrencySymbol(item.currency)}
                        {item.fee} ({item.currency})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedFee && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">Registration Fee:</span>
                      <span className="text-2xl font-bold text-blue-900">
                        {getCurrencySymbol(selectedFee.currency)}
                        {selectedFee.fee} ({selectedFee.currency})
                      </span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                      placeholder="First name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                      placeholder="Last name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Affiliation/Institution *
                  </label>
                  <input
                    type="text"
                    name="affiliation"
                    required
                    value={formData.affiliation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                    placeholder="Your institution or organization"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Designation *
                  </label>
                  <input
                    type="text"
                    name="designation"
                    required
                    value={formData.designation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                    placeholder="Student, Faculty, Researcher, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition resize-none"
                    placeholder="Your address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dietary Requirements
                  </label>
                  <input
                    type="text"
                    name="dietary"
                    value={formData.dietary}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                    placeholder="Vegetarian, Vegan, Allergies, etc."
                  />
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <div className="flex items-start mb-4">
                      <CreditCard className="text-blue-900 mr-3 flex-shrink-0" size={24} />
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Payment Information</h3>
                        <p className="text-sm text-gray-600">
                          After submitting your registration, you will receive payment instructions via email.
                          Multiple payment options including bank transfer, UPI, and credit/debit cards are available.
                          International participants will receive details for payment in USD.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-900 text-white py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors transform hover:scale-105"
                  >
                    Complete Registration
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Registration;
