export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100 p-6">
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl max-w-md w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>
        <form className="space-y-5">
          <div>
            <label className="block text-gray-600 text-sm mb-2">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition"
            />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition"
            />
          </div>
          <div>
            <label className="block text-gray-600 text-sm mb-2">Company</label>
            <input
              type="text"
              placeholder="Your Company"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-500 transition"
          >
            Create Account
          </button>
        </form>
        <p className="mt-6 text-sm text-gray-500 text-center">
          Already have an account? <a href="/login" className="text-indigo-600 font-medium">Sign In</a>
        </p>
      </div>
    </div>
  );
}