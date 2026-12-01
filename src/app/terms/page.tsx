import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-black text-white mb-8 italic uppercase">Terms of Service</h1>
          <div className="bg-card-bg border border-violet-900/50 rounded-2xl p-8 space-y-6 text-slate-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using top10ukplatforms.com, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website&apos;s particular services, you shall be subject to any posted guidelines or rules applicable to such services.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Use of Service</h2>
              <p>
                The information provided on this website is for informational purposes only. We do not provide financial or gambling advice. You are responsible for verifying the information provided before making any decisions based on it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Age Restriction</h2>
              <p>
                You must be at least 18 years of age to use this website. By using this website, you warrant that you are at least 18 years old and have the legal capacity to enter into this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Limitation of Liability</h2>
              <p>
                top10ukplatforms.com shall not be liable for any direct, indirect, incidental, special or consequential damages resulting from the use or the inability to use the service or for cost of procurement of substitute goods and services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Modifications</h2>
              <p>
                We reserve the right to change these terms from time to time as it sees fit and your continued use of the site will signify your acceptance of any adjustment to these terms.
              </p>
            </section>
          </div>
          <div className="mt-8">
            <Link href="/" className="text-accent hover:underline font-bold flex items-center gap-2">
              <span>←</span> Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
