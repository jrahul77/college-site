import { FileText } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function TermsOfServicePage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("terms-of-service");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1F1C18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-[#F8F5EE] border-b border-[#D8D0C1] py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-3">
              <FileText className="w-4 h-4" /> Institutional Ordinance &amp; Service Agreement
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1F1C18]">
              Terms of Service
            </h1>
            <p className="text-[#5A534A] mt-2.5 text-sm">
              {cms.site_name} &middot; Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] border-t-2 border-t-[#A67C37] p-7 sm:p-12">
              <MarkdownRenderer content={cms.terms_of_service_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
