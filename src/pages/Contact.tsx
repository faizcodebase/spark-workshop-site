import { useState } from 'react';
import { Mail, Phone, MapPin, User, Send, CheckCircle2 } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const coordinators = [
    {
      name: 'Prof. Anil Kumar Sharma',
      role: 'Organizing Chair',
      department: 'Department of Civil Engineering',
      email: 'anil.sharma@ce.iitr.ac.in',
      phone: '+91-1332-285432',
    },
    {
      name: 'Dr. Ramesh Gupta',
      role: 'Co-Coordinator',
      department: 'Department of Civil Engineering',
      email: 'ramesh.gupta@ce.iitr.ac.in',
      phone: '+91-1332-285433',
    },
    {
      name: 'Dr. Sunita Verma',
      role: 'Registration Coordinator',
      department: 'Department of Civil Engineering',
      email: 'sunita.verma@ce.iitr.ac.in',
      phone: '+91-1332-285434',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Mail className="mx-auto mb-4" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Have questions? We're here to help
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="text-blue-900" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-700">
                      Department of Civil Engineering<br />
                      Indian Institute of Technology Roorkee<br />
                      Roorkee, Uttarakhand 247667, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="text-blue-900" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-700">
                      General Inquiries: workshop@ce.iitr.ac.in<br />
                      Registration: register@ce.iitr.ac.in<br />
                      Abstract Submission: abstracts@ce.iitr.ac.in
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="text-blue-900" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-700">
                      Main Office: +91-1332-285311<br />
                      Department: +91-1332-285432
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-200 rounded-xl overflow-hidden shadow-md" style={{ height: '300px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3461.1234567890!2d77.8950!3d29.8650!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eb36116d49e2d%3A0xa5c7d6b3e5f8c6d7!2sIndian%20Institute%20of%20Technology%20Roorkee!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="mx-auto text-green-600 mb-4" size={64} />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-600">Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                          placeholder="Enter your name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition"
                      >
                        <option value="">Select a subject</option>
                        <option value="registration">Registration Inquiry</option>
                        <option value="abstract">Abstract Submission</option>
                        <option value="accommodation">Accommodation</option>
                        <option value="travel">Travel Information</option>
                        <option value="sponsorship">Sponsorship</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition resize-none"
                        placeholder="Enter your message here..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-900 text-white py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors transform hover:scale-105 flex items-center justify-center"
                    >
                      <Send className="mr-2" size={20} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Organizing Committee</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coordinators.map((coordinator, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {coordinator.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-xl text-gray-900 mb-1">{coordinator.name}</h3>
                  <p className="text-blue-900 font-semibold mb-2">{coordinator.role}</p>
                  <p className="text-sm text-gray-600 mb-4">{coordinator.department}</p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-center text-sm text-gray-700">
                      <Mail size={16} className="mr-2 text-blue-900" />
                      <a href={`mailto:${coordinator.email}`} className="hover:text-blue-900 transition-colors">
                        {coordinator.email}
                      </a>
                    </div>
                    <div className="flex items-center justify-center text-sm text-gray-700">
                      <Phone size={16} className="mr-2 text-blue-900" />
                      <span>{coordinator.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Office Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">Weekdays</h3>
              <p className="text-blue-100 text-lg">Monday - Friday</p>
              <p className="text-2xl font-bold mt-2">9:00 AM - 5:00 PM IST</p>
            </div>
            <div className="bg-blue-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">Weekend Support</h3>
              <p className="text-blue-100 text-lg">Email Support Only</p>
              <p className="text-lg mt-2">Response within 24 hours</p>
            </div>
          </div>
          <p className="mt-8 text-blue-100">
            For urgent matters during the workshop, please contact the help desk at the registration counter.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Contact;
