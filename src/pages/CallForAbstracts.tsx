import { useState } from 'react';
import { FileText, Upload, Calendar, CheckCircle2 } from 'lucide-react';

function CallForAbstracts() {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    email: '',
    affiliation: '',
    coAuthors: '',
    theme: '',
    abstract: '',
    keywords: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // ✅ Updated, unique research themes
  const themes = [
    'Data-driven climate risk assessment',
    'Resilient infrastructure planning and design',
    'Urban resilience and policy frameworks',
    'Disaster mitigation and emergency preparedness',
    'Sustainable transport and smart cities',
    'Flooding and hydrological risk management',
    'Big data analytics for climate and infrastructure',
    'Climate policy, governance, and decision support',
    'Modeling, simulation, and digital twins',
    'Landslide and geohazard risk assessment',
    'Cyclone and extreme weather impact modeling',
    'Heatwave analysis and adaptation strategies',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // here later you can add real submit logic (API / email)
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        title: '',
        author: '',
        email: '',
        affiliation: '',
        coAuthors: '',
        theme: '',
        abstract: '',
        keywords: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const wordCount =
    formData.abstract.split(/\s+/).filter((word) => word.length > 0).length;

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FileText className="mx-auto mb-4" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Call for Abstracts</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              We invite original research contributions addressing climate change,
              resilient infrastructure, and urban resilience.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border-l-4 border-blue-900 p-6 rounded-r-lg mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Submission Guidelines</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Abstracts should not exceed 500 words.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Submit in PDF or MS Word format.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Include title, author names, affiliations, and keywords.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Clearly state the research objectives and methodology.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="mr-3 mt-1 text-blue-900 flex-shrink-0" size={20} />
                <span>Highlight key findings and contributions.</span>
              </li>
            </ul>
          </div>

          {/* Research Themes */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Research Themes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {themes.map((theme, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-900 transition-colors"
                >
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 font-medium">{theme}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Dates */}
          <div className="bg-gray-50 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Calendar className="mr-3 text-blue-900" size={28} />
              Important Dates
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="text-gray-700 font-medium">Abstract Submission Deadline</span>
                <span className="text-blue-900 font-bold">January 05, 2026</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="text-gray-700 font-medium">Notification of Acceptance</span>
                <span className="text-blue-900 font-bold">January 12, 2026</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="text-gray-700 font-medium">Early Bird Registration</span>
                <span className="text-blue-900 font-bold">January 20, 2026</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Workshop Dates</span>
                <span className="text-blue-900 font-bold">February 2-3, 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Submission form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Submit Your Abstract
            </h2>

            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="mx-auto text-green-600 mb-4" size={64} />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Abstract Submitted Successfully!
                </h3>
                <p className="text-gray-600">
                  Thank you for your submission. You will receive a confirmation email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Abstract Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                    placeholder="Enter your abstract title"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Author Name *
                    </label>
                    <input
                      type="text"
                      name="author"
                      required
                      value={formData.author}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                      placeholder="Full name"
                    />
                  </div>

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
                      placeholder="author@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Affiliation *
                  </label>
                  <input
                    type="text"
                    name="affiliation"
                    required
                    value={formData.affiliation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                    placeholder="Institution/Organization"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Co-Authors
                  </label>
                  <input
                    type="text"
                    name="coAuthors"
                    value={formData.coAuthors}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                    placeholder="Separate multiple authors with commas"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Research Theme *
                  </label>
                  <select
                    name="theme"
                    required
                    value={formData.theme}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select a theme</option>
                    {themes.map((theme, index) => (
                      <option key={index} value={theme}>
                        {theme}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Keywords *
                  </label>
                  <input
                    type="text"
                    name="keywords"
                    required
                    value={formData.keywords}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                    placeholder="3–5 keywords separated by commas"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Abstract (Max 500 words) *
                  </label>
                  <textarea
                    name="abstract"
                    required
                    value={formData.abstract}
                    onChange={handleChange}
                    rows={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition resize-none"
                    placeholder="Enter your abstract here..."
                  />
                  <p
                    className={`text-sm mt-2 ${wordCount > 500 ? 'text-red-600' : 'text-gray-500'
                      }`}
                  >
                    {wordCount} / 500 words
                    {wordCount > 500 && ' (Please reduce to 500 words.)'}
                  </p>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-900 transition-colors cursor-pointer">
                  <Upload className="mx-auto text-gray-400 mb-3" size={40} />
                  <p className="text-gray-700 font-medium mb-1">Upload Abstract Document</p>
                  <p className="text-sm text-gray-500">PDF or MS Word (Optional)</p>
                  <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-900 text-white py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors transform hover:scale-105"
                >
                  Submit Abstract
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CallForAbstracts;
