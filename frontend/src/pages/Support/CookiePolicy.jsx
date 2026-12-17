import React from "react";
import Header from "../../components/Header/Header";
import Seo from "../../components/Seo";

function CookiePolicy() {
  return (
    <>
      <Seo breadcrumb="Cookie Policy"
        title="Cookie Policy | Azzunique"
        description="Learn which cookies and tracking tools azzunique.com uses, why we use them and how you can manage your cookie choices in your browser settings."
      />
      <Header />

      <div className="min-h-screen bg-white text-[#10154d]">
        {/* Hero Section */}
        <section className="bg-[#f5f5f5] px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#3557ff]">
              Legal
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
              Cookie Policy
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-7 text-[#10154d]/65 md:text-lg">
              This Cookie Policy explains how Azzunique ("Azzunique," "we,"
              "us," or "our") uses cookies and similar technologies when you
              visit or interact with our website. It explains what cookies are,
              why we may use them, and the choices available to you regarding
              their use.
            </p>

            <p className="mt-6 max-w-3xl text-base leading-7 text-[#10154d]/65 md:text-sm">
              Last Updated: September 3, 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="px-6 py-16 md:px-12 lg:px-20">
          <div className="mx-auto max-w-4xl space-y-12">
            {/* 1 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                1. What Are Cookies?
              </h2>

              <p className="leading-8 text-[#10154d]/70">
                Cookies are small text files that websites may store on your
                device when you visit them. Cookies allow a website to recognize
                your device and remember certain information about your visit,
                preferences, and interactions.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                We may also use technologies similar to cookies, including
                pixels, web beacons, local storage, and other tracking
                technologies, where applicable.
              </p>
            </div>

            {/* 2 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                2. How We Use Cookies
              </h2>

              <p className="mb-4 leading-8 text-[#10154d]/70">
                Azzunique may use cookies and similar technologies for purposes
                including:
              </p>

              <ul className="space-y-3 pl-6 text-[#10154d]/70">
                <li className="list-disc">
                  <strong>Website Functionality:</strong> To ensure that our
                  website operates properly and to enable essential features.
                </li>

                <li className="list-disc">
                  <strong>Preferences:</strong> To remember your preferences and
                  settings where applicable.
                </li>

                <li className="list-disc">
                  <strong>Performance and Analytics:</strong> To understand how
                  visitors use our website, including which pages are viewed,
                  how visitors navigate the website, and whether technical
                  errors occur.
                </li>

                <li className="list-disc">
                  <strong>Security:</strong> To help protect our website, users,
                  and services and to detect, prevent, or investigate suspicious
                  or fraudulent activity.
                </li>

                <li className="list-disc">
                  <strong>Service Improvement:</strong> To analyze website usage
                  and improve our website, content, functionality, and overall
                  user experience.
                </li>

                <li className="list-disc">
                  <strong>Marketing and Advertising:</strong> Where applicable,
                  cookies or similar technologies may be used to understand
                  interactions with promotional content and provide more
                  relevant communications or advertising.
                </li>
              </ul>
            </div>

            {/* 3 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                3. Types of Cookies We May Use
              </h2>

              <div className="space-y-6">
                {/* Essential */}
                <div className="rounded-2xl border border-[#10154d]/10 p-6">
                  <h3 className="mb-2 text-xl font-semibold">
                    Essential Cookies
                  </h3>

                  <p className="leading-7 text-[#10154d]/65">
                    Essential cookies are necessary for the basic operation and
                    security of our website. They may support functions such as
                    navigation, session management, authentication, security,
                    and access to certain website features.
                  </p>

                  <p className="mt-3 leading-7 text-[#10154d]/65">
                    These cookies generally cannot be disabled through our
                    website because doing so may affect essential website
                    functionality.
                  </p>
                </div>

                {/* Analytics */}
                <div className="rounded-2xl border border-[#10154d]/10 p-6">
                  <h3 className="mb-2 text-xl font-semibold">
                    Performance and Analytics Cookies
                  </h3>

                  <p className="leading-7 text-[#10154d]/65">
                    Performance and analytics cookies help us understand how
                    visitors interact with our website. They may collect
                    information such as pages visited, time spent on pages,
                    navigation patterns, browser information, and technical
                    errors.
                  </p>

                  <p className="mt-3 leading-7 text-[#10154d]/65">
                    This information may be used to monitor website performance,
                    identify areas for improvement, and enhance the overall user
                    experience.
                  </p>
                </div>

                {/* Functional */}
                <div className="rounded-2xl border border-[#10154d]/10 p-6">
                  <h3 className="mb-2 text-xl font-semibold">
                    Functional Cookies
                  </h3>

                  <p className="leading-7 text-[#10154d]/65">
                    Functional cookies allow the website to remember choices and
                    preferences you make, such as certain settings or previously
                    selected options. These cookies may help provide a more
                    personalized and convenient browsing experience.
                  </p>
                </div>

                {/* Advertising */}
                <div className="rounded-2xl border border-[#10154d]/10 p-6">
                  <h3 className="mb-2 text-xl font-semibold">
                    Advertising and Marketing Cookies
                  </h3>

                  <p className="leading-7 text-[#10154d]/65">
                    Where applicable, Azzunique or its service providers may use
                    advertising or marketing cookies and similar technologies to
                    understand interactions with promotional content, measure
                    the effectiveness of campaigns, or provide more relevant
                    advertising.
                  </p>

                  <p className="mt-3 leading-7 text-[#10154d]/65">
                    The use of such technologies will be subject to applicable
                    laws and any consent requirements that may apply.
                  </p>
                </div>
              </div>
            </div>

            {/* 4 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                4. Third-Party Cookies
              </h2>

              <p className="leading-8 text-[#10154d]/70">
                Certain third-party services integrated into or supporting our
                website may place cookies or use similar technologies on your
                device.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                These third parties may include, where applicable:
              </p>

              <ul className="mt-4 space-y-3 pl-6 text-[#10154d]/70">
                <li className="list-disc">
                  Analytics and measurement providers
                </li>

                <li className="list-disc">
                  Security and fraud-prevention providers
                </li>

                <li className="list-disc">Embedded content providers</li>

                <li className="list-disc">
                  Advertising and marketing partners
                </li>

                <li className="list-disc">
                  Other technology or service providers
                </li>
              </ul>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                Third-party cookies and technologies are controlled by the
                respective third parties and may be subject to their own privacy
                and cookie policies. We recommend reviewing the relevant
                third-party privacy and cookie documentation for information
                about how they process information.
              </p>
            </div>

            {/* 5 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                5. Session and Persistent Cookies
              </h2>

              <p className="leading-8 text-[#10154d]/70">
                Cookies may be either session cookies or persistent cookies.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                <strong>Session cookies</strong> are temporary and are generally
                deleted from your device when you close your web browser.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                <strong>Persistent cookies</strong> remain on your device for a
                specified period or until they expire or are deleted by you.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                The duration of a cookie may vary depending on its purpose and
                the service that places it.
              </p>
            </div>

            {/* 6 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                6. Managing Your Cookie Preferences
              </h2>

              <p className="leading-8 text-[#10154d]/70">
                You may be able to control, block, or delete cookies through
                your browser settings. Most browsers provide options that allow
                you to manage cookies and similar technologies.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                Depending on the functionality available on our website, you may
                also be provided with options to manage your cookie preferences
                through a cookie consent or preference-management tool.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                Please note that disabling or refusing certain cookies may
                affect the functionality, performance, or availability of some
                features of our website.
              </p>
            </div>

            {/* 7 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                7. Cookies and Personal Information
              </h2>

              <p className="leading-8 text-[#10154d]/70">
                Cookies and similar technologies may collect information such as
                your device information, browser type, IP address, website
                interactions, preferences, and usage information.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                In some circumstances, this information may be associated with
                information that can identify or relate to an individual. Where
                applicable, we handle personal information collected through our
                website in accordance with our Privacy Statement and applicable
                laws.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                We do not intend to use cookies to collect more personal
                information than is reasonably necessary for the purposes
                described in this Cookie Policy.
              </p>
            </div>

            {/* 8 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                8. Changes to This Cookie Policy
              </h2>

              <p className="leading-8 text-[#10154d]/70">
                We may update this Cookie Policy from time to time to reflect
                changes in:
              </p>

              <ul className="mt-4 space-y-3 pl-6 text-[#10154d]/70">
                <li className="list-disc">Our website or services.</li>

                <li className="list-disc">
                  The cookies and technologies we use.
                </li>

                <li className="list-disc">
                  Applicable laws or regulatory requirements.
                </li>

                <li className="list-disc">
                  Our privacy and data-handling practices.
                </li>
              </ul>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                When we make changes, we will publish the updated Cookie Policy
                on this page and revise the "Last Updated" date accordingly.
              </p>

              <p className="mt-4 leading-8 text-[#10154d]/70">
                We encourage you to review this page periodically to stay
                informed about our use of cookies and similar technologies.
              </p>
            </div>

            {/* 9 */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
                9. Contact Us
              </h2>

              <div className="rounded-3xl bg-[#f5f5f5] p-8 md:p-10">
                <p className="leading-8 text-[#10154d]/70">
                  If you have any questions, concerns, or requests regarding
                  this Cookie Policy or our use of cookies and similar
                  technologies, please contact us using the contact information
                  provided on our website.
                </p>

                <p className="mt-4 font-semibold text-[#10154d]">Azzunique</p>

                <p className="mt-2 leading-7 text-[#10154d]/65">
                  For privacy-related matters, please refer to our Privacy
                  Statement.
                </p>

                <a
                  href="/contact"
                  className="mt-6 inline-flex items-center rounded-full bg-[#3557ff] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#10154d]"
                >
                  Contact Azzunique
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default CookiePolicy;
