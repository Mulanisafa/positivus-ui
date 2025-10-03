export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 md:px-20 py-12">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-bold">🌟 Positivus</h3>
          <p>Email: info@positivus.com</p>
          <p>Phone: 555-567-8901</p>
          <p>Address: 1234 Main St, Stardust State</p>
        </div>
        <div>
          <h3 className="font-bold">Subscribe</h3>
          <div className="flex mt-2">
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-2 rounded-l-lg text-black w-full md:w-auto"
            />
            <button className="bg-lime-400 px-4 py-2 rounded-r-lg">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <p className="mt-6 text-gray-400 text-sm">
        © 2023 Positivus. All Rights Reserved.
      </p>
    </footer>
  );
}
