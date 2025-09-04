import { Mail, Hourglass, Facebook, Twitter, Linkedin, Shield } from 'lucide-react';

export default function ComingSoonPage({ title }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-800 to-slate-900 px-5">
      <div className="bg-white/90 dark:bg-gray-900/80 shadow-xl rounded-xl max-w-lg w-full p-8 space-y-6 text-center">
        <div className="flex justify-center mb-4">
          <Shield className="w-14 h-14 text-indigo-600 bg-indigo-200 rounded-full p-3" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{title}</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2">
          <Hourglass className="inline-block w-6 h-6 text-indigo-500" aria-hidden="true" />
          Coming Soon - Get Notified When We Launch!
        </p>
        <form className="mt-6 flex flex-col gap-4">
          <label htmlFor="email" className="text-sm text-gray-700 dark:text-gray-200 text-left flex items-center gap-1">
            <Mail className="w-4 h-4" />
            Join the waitlist
          </label>
          <div className="flex">
            <input
              id="email"
              type="email"
              required
              placeholder="Your email"
              className="flex-1 rounded-l-lg border border-gray-300 dark:border-gray-700 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:text-white transition"
            />
            <button
              type="submit"
              className="inline-flex items-center px-6 py-2 bg-indigo-600 text-white font-semibold rounded-r-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400 transition"
            >
              Notify Me
            </button>
          </div>
        </form>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" aria-label="Facebook" className="text-gray-500 hover:text-indigo-600"><Facebook /></a>
          <a href="#" aria-label="Twitter" className="text-gray-500 hover:text-indigo-600"><Twitter /></a>
          <a href="#" aria-label="LinkedIn" className="text-gray-500 hover:text-indigo-600"><Linkedin /></a>
        </div>
        <div className="text-xs text-gray-400 pt-4">Powered by Safety Review • We respect your privacy</div>
      </div>
    </div>
  );
}
