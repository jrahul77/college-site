import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1F1C18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Editorial Contact Header */}
        <section className="bg-[#F8F5EE] border-b border-[#D8D0C1] py-14 lg:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#A67C37]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37]">
                Direct ERP Contact Desk
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#1F1C18]">
              Contact {cms.site_name}
            </h1>
            <p className="text-[#5A534A] mt-3.5 max-w-2xl text-base leading-relaxed border-l-2 border-[#A67C37] pl-5">
              Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        {/* Directory & Inquiry Form */}
        <section className="py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] border-t-2 border-t-[#6B1420] p-6 sm:p-7 space-y-5">
                <div className="pb-4 border-b border-[#D8D0C1]">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
                    Registrar &amp; Admissions
                  </div>
                  <h2 className="font-serif text-xl font-bold text-[#1F1C18] mt-1">
                    Reach Us Directly
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-1 shrink-0 text-[#A67C37]" />
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A534A]">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-semibold text-[#1F1C18] hover:text-[#6B1420] hover:underline"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 mt-1 shrink-0 text-[#A67C37]" />
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A534A]">
                        Phone
                      </div>
                      <div className="font-semibold text-[#1F1C18]">{cms.contact_phone}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#A67C37]" />
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A534A]">
                        Campus Address
                      </div>
                      <div className="text-[#5A534A] leading-relaxed">{cms.contact_address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 mt-1 shrink-0 text-[#A67C37]" />
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A534A]">
                        Operating Hours
                      </div>
                      <div className="text-[#5A534A]">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#EFEAE0] rounded-[2px] border border-[#D8D0C1] p-6 space-y-2">
                <div className="flex items-center gap-2 font-serif font-bold text-[#1F1C18] text-base">
                  <ShieldCheck className="w-4 h-4 text-[#6B1420]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#5A534A] leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-[#FFFFFF] border border-[#D8D0C1] px-1.5 py-0.5 rounded-[2px] font-mono text-[#1F1C18]">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#1F1C18]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] p-8 text-sm text-[#5A534A]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
