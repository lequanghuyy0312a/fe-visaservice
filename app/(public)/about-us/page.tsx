export default function AboutUsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">About Us</h1>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="prose max-w-none">
          <p className="text-lg text-gray-600 mb-6">
            VISA-VIETNAM.ORG.VN is a commercial website for Vietnam visa on arrival, NOT website of the government. 
            Operated by Tour Vietnam.,Ltd - the leading responsible destination management company (DMC) in Vietnam for travel service quality.
          </p>
          
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            We are committed to providing the most trusted and efficient Vietnam visa, immigration & expatriate consultant services 
            to travelers worldwide.
          </p>
          
          <h2 className="text-2xl font-bold mb-4">Why Choose Us</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Most trusted Vietnam visa service provider</li>
            <li>Fast and reliable processing</li>
            <li>24/7 customer support</li>
            <li>Secure online payment system</li>
            <li>Expert consultation services</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
