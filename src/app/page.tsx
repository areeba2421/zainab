export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to BrightBiz Solutions
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Helping you grow your business with modern digital strategies.
        </p>
        <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100">
          Get Started
        </button>
      </section>

      {/* Services Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-8">Our Services</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Marketing</h3>
            <p>
              Reach more customers with tailored online marketing campaigns.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <p>
              Modern, responsive websites designed to fit your brand perfectly.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Consulting</h3>
            <p>
              Expert business advice to help you make smarter decisions.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-6">About Us</h2>
        <p className="max-w-3xl mx-auto text-center text-lg">
          BrightBiz Solutions is a team of creative professionals passionate
          about helping businesses succeed. We combine technology and strategy
          to deliver results that matter.
        </p>
      </section>

      {/* Team Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-8">Meet Our Team</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-white p-6 rounded-xl shadow">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-lg font-semibold">Sarah Johnson</h3>
            <p className="text-gray-500">CEO & Founder</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-lg font-semibold">Michael Lee</h3>
            <p className="text-gray-500">Head of Marketing</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-lg font-semibold">Emma Davis</h3>
            <p className="text-gray-500">Lead Developer</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-8">What Our Clients Say</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="italic mb-4">
              "BrightBiz helped us increase our online sales by 50% in just 3
              months!"
            </p>
            <h4 className="font-semibold">— John Smith, TechCorp</h4>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="italic mb-4">
              "Professional team and amazing results. Highly recommended!"
            </p>
            <h4 className="font-semibold">— Anna Brown, StartUpX</h4>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 md:px-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center py-4">
        © 2025 BrightBiz Solutions. All rights reserved.
      </footer>
    </main>
  );
}
