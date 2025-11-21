import { Plane, Train, Car, Hotel, MapPin, Phone, Mail } from 'lucide-react';

function Logistics() {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <MapPin className="mx-auto mb-4" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Travel & Accommodation</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Everything you need to know for your visit to IIT Roorkee
            </p>
          </div>
        </div>
      </section>

      {/* Getting to IIT Roorkee section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Getting to IIT Roorkee</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              IIT Roorkee is located in Roorkee, Uttarakhand, India - approximately 180 km from New Delhi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* By Air */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-blue-900 transition-colors hover:shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Plane className="text-blue-900" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">By Air</h3>
              <div className="mb-6">
                <h4 className="font-bold text-gray-900 mb-2">Nearest Airports:</h4>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-semibold text-gray-900">Indira Gandhi International Airport, Delhi</p>
                    <p className="text-sm text-gray-600 mt-1">Distance: ~180 km (approx. 4 hours)</p>
                    <p className="text-sm text-gray-600">Recommended for international travelers</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-semibold text-gray-900">Jolly Grant Airport, Dehradun</p>
                    <p className="text-sm text-gray-600 mt-1">Distance: ~65 km (approx. 1.5 hours)</p>
                    <p className="text-sm text-gray-600">Domestic flights available</p>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-900 p-4 rounded-r-lg">
                <p className="text-sm text-gray-700">
                  <strong>From Delhi Airport:</strong> Book a taxi or private transfer to IIT Roorkee. Pre-booking recommended.
                </p>
              </div>
            </div>

            {/* By Train */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-blue-900 transition-colors hover:shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Train className="text-blue-900" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">By Train</h3>
              <div className="mb-6">
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <p className="font-semibold text-gray-900">Roorkee Railway Station</p>
                  <p className="text-sm text-gray-600 mt-1">Distance from IIT: ~5 km</p>
                  <p className="text-sm text-gray-600">Station Code: RK</p>
                  <p className="text-sm text-gray-600 mt-2">Well connected to major cities</p>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Major Trains from Delhi:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Shatabdi Express (Multiple daily departures)</li>
                  <li>• Jan Shatabdi Express</li>
                  <li>• Dehradun Express</li>
                  <li>• Various other Express trains</li>
                </ul>
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-900 p-4 rounded-r-lg">
                <p className="text-sm text-gray-700">
                  <strong>From Station:</strong> Autos/taxis available. ~15 minutes to campus.
                </p>
              </div>
            </div>

            {/* By Road */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-blue-900 transition-colors hover:shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Car className="text-blue-900" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">By Road</h3>
              <div className="mb-6">
                <h4 className="font-bold text-gray-900 mb-3">From Major Cities:</h4>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="font-semibold text-gray-900">From Delhi</p>
                    <p className="text-sm text-gray-600">Via NH-334, ~170 km, ~4 hours</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="font-semibold text-gray-900">From Dehradun</p>
                    <p className="text-sm text-gray-600">Via NH-72, ~65 km, ~1.5 hours</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="font-semibold text-gray-900">From Haridwar</p>
                    <p className="text-sm text-gray-600">Via NH-334, ~30 km, ~45 minutes</p>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-900 p-4 rounded-r-lg">
                <p className="text-sm text-gray-700">
                  <strong>Bus Services:</strong> Regular bus services from ISBT Delhi, Dehradun, Haridwar to Roorkee.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Accommodation section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Hotel className="mx-auto mb-4 text-blue-900" size={48} />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Accommodation</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* On-campus guest house */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">On-Campus Guest House</h3>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">IIT Roorkee Guest House</h4>
                  <p className="text-gray-700 text-sm mb-3">
                    Limited rooms for workshop participants – first-come-first-served.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Room Types & Rates:</strong>
                    </p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Single Room: ₹1,200 per night</li>
                      <li>• Double Room: ₹1,800 per night</li>
                      <li>• Suite: ₹2,500 per night</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Facilities:</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Air-conditioned rooms</li>
                    <li>• WiFi connectivity</li>
                    <li>• Dining facility</li>
                    <li>• 24-hour front desk</li>
                  </ul>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                <p className="text-sm text-gray-700">
                  <strong>Booking:</strong> Contact the workshop organisers early to reserve rooms.
                </p>
              </div>
            </div>

            {/* Nearby Hotels */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Nearby Hotels</h3>

              <div className="space-y-4">
                <div className="border-2 border-gray-200 p-4 rounded-lg hover:border-blue-900 transition-colors">
                  <h4 className="font-bold text-gray-900">Hotel Centre Point</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    22/224, Civil Lines, Roorkee 247667 – ~1 km from IIT Roorkee
                  </p>
                  <p className="text-sm text-gray-700 mt-2">Rate: ₹2,000 – ₹3,000 per night</p>
                  <p className="text-sm text-gray-600 mt-1">Contact: +91-78950-43739</p>
                </div>

                <div className="border-2 border-gray-200 p-4 rounded-lg hover:border-blue-900 transition-colors">
                  <h4 className="font-bold text-gray-900">Hotel Raj Mahal Roorkee</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Delhi-Dehradun Road (NH-73), Rampur, Roorkee 247667 – ~4 km from IIT Roorkee
                  </p>
                  <p className="text-sm text-gray-700 mt-2">Rate: ₹2,000 – ₹4,000 per night</p>
                  <p className="text-sm text-gray-600 mt-1">Contact: +91-70557-05692</p>
                </div>

                <div className="border-2 border-gray-200 p-4 rounded-lg hover:border-blue-900 transition-colors">
                  <h4 className="font-bold text-gray-900">Hometel Roorkee – A Sarovar Hotel</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    NH-73 Roorkee-Dehradun Highway, Karondi, Roorkee 247667 – ~10 km from IIT Roorkee
                  </p>
                  <p className="text-sm text-gray-700 mt-2">Rate: ₹4,000–₹5,000 per night</p>
                  <p className="text-sm text-gray-600 mt-1">Contact: +91-99273-98010</p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-900 p-4 rounded-r-lg mt-6">
                <p className="text-sm text-gray-700">
                  <strong>Tip:</strong> Book early. Mention the workshop for discounts. Rate ranges are indicative.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Tourist Places section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nearby Places of Interest</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              Explore the beautiful surroundings during your stay in Uttarakhand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-900 transition-colors hover:shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Haridwar</h3>
              <p className="text-sm text-gray-700 mb-2">Distance: ~30 km (~45 min drive)</p>
              <p className="text-sm text-gray-700">
                Famous for Ganga Aarti, temples & spiritual tourism.
              </p>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-900 transition-colors hover:shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Rishikesh</h3>
              <p className="text-sm text-gray-700 mb-2">Distance: ~30-35 km (~45-60 min)</p>
              <p className="text-sm text-gray-700">
                Adventure sports, yoga, river rafting & hill views.
              </p>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-900 transition-colors hover:shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mussoorie</h3>
              <p className="text-sm text-gray-700 mb-2">Distance: ~80-90 km (~2-2.5 hours)</p>
              <p className="text-sm text-gray-700">
                Hill-station with scenic views, nature walks & cool weather.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Note: Drive times may vary due to traffic. Plan extra time for evening sessions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact & Map section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Campus Map & Contact</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-6"></div>
          </div>

          <div className="bg-gray-200 rounded-xl overflow-hidden shadow-lg mb-8" style={{ height: '400px' }}>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <MapPin className="text-blue-900 mb-3" size={32} />
              <h3 className="font-bold text-gray-900 mb-2">Address</h3>
              <p className="text-gray-700 text-sm">
                Department of Civil Engineering<br />
                Indian Institute of Technology Roorkee<br />
                Roorkee, Uttarakhand 247667<br />
                India
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <Phone className="text-blue-900 mb-3" size={32} />
              <h3 className="font-bold text-gray-900 mb-2">Contact</h3>
              <p className="text-gray-700 text-sm">
                Main Reception: +91-1332-285311<br />
                Department: +91-1332-285432<br />
                Guest House: +91-1332-285123
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <Mail className="text-blue-900 mb-3" size={32} />
              <h3 className="font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-700 text-sm">
                General: workshop@ce.iitr.ac.in<br />
                Registration: register@ce.iitr.ac.in<br />
                Accommodation: guest@iitr.ac.in
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Logistics;
