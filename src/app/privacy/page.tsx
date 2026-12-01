import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-black text-white mb-8 italic uppercase">Privacy Policy</h1>
          <div className="bg-card-bg border border-violet-900/50 rounded-2xl p-8 space-y-6 text-slate-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
              <p>
                Welcome to top10ukplatforms.com (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. The Data We Collect</h2>
              <p>
                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
              </p>
              <ul className="list-disc ml-6 mt-4 space-y-2">
                <li>Usage Data includes information about how you use our website.</li>
                <li>Technical Data includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Affiliate Disclosure</h2>
              <p>
                top10ukplatforms.com is an affiliate marketing website. This means that we may earn a commission if you click on a link to a third-party website and make a purchase or sign up for a service. This does not affect the price you pay or the quality of the service you receive.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Cookies</h2>
              <p>
                We use cookies to enhance your experience on our website. You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Contact Us</h2>
              <p>
                If you have any questions about this privacy policy, please contact us via our <Link href="/contact" className="text-accent hover:underline">Contact Page</Link>.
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
