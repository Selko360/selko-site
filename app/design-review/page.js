import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ProductPreview from '@/components/ProductPreview';
import Link from 'next/link';

export const metadata = { title: 'Website design review', robots: { index: false, follow: false } };
const features = [
 ['Credential tracking','Keep licenses, certifications and renewal dates organized.'],
 ['Document management','Bring employee records and document review into one workspace.'],
 ['People & locations','See employee records and requirements across your locations.'],
 ['Continuing education','Organize education records and renewal cycles.']
];
const workflows = [
 ['launch-documents.png','Know what needs attention.','Review document status and upcoming deadlines without searching through spreadsheets.'],
 ['launch-profile.png','One place for employee records.','Keep requirements and supporting documents together.'],
 ['launch-staff.png','See your workforce clearly.','Organize people, locations and account status.']
];
export default function DesignReview(){
 return <><Nav/><main className="bg-white text-ink">
 <section className="bg-[#f1f7f7] border-b border-line">
 <div className="max-w-content mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
 <div><p className="text-sm font-semibold uppercase tracking-widest text-[#087f83]">Workforce compliance, simplified</p>
 <h1 className="font-display text-5xl lg:text-6xl leading-tight mt-5">Less paperwork.<br/>Fewer mistakes.<br/><span className="text-[#087f83]">Greater peace of mind.</span></h1>
 <p className="text-lg text-ink-soft leading-relaxed mt-6">Organize employee credentials, documents and renewal deadlines in one connected workspace. Built for the people who run businesses.</p>
 <div className="flex flex-wrap gap-3 mt-8"><Link href="/subscribe" className="bg-[#10254a] text-white rounded-lg px-6 py-3 font-semibold">Request a demo</Link><a href="#review-platform" className="border border-ink rounded-lg px-6 py-3 font-semibold">Explore the platform</a></div></div>
 <div className="min-w-0"><ProductPreview file="launch-overview.png"/></div>
 </div></section>
 <section className="max-w-content mx-auto px-6 py-8 grid sm:grid-cols-3 gap-6 border-b border-line">{['Know what is due','Spend less time chasing paperwork','Keep teams organized'].map(t=><p key={t} className="font-semibold text-center text-lg">{t}</p>)}</section>
 <section id="review-platform" className="max-w-content mx-auto px-6 py-20 scroll-mt-32"><p className="text-sm font-semibold uppercase tracking-widest text-[#087f83]">The platform</p><h2 className="font-display text-4xl mt-3">One workspace. Less administrative work.</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">{features.map(([t,d],i)=><article key={t} className="border border-line rounded-xl p-6"><span className="text-[#087f83] font-semibold text-sm">0{i+1}</span><h3 className="font-display text-xl mt-4">{t}</h3><p className="text-ink-soft mt-3">{d}</p></article>)}</div></section>
 <section className="bg-[#f7f9fb]"><div className="max-w-content mx-auto px-6 py-16"><p className="text-sm font-semibold uppercase tracking-widest text-[#087f83]">Explore the experience</p><h2 className="font-display text-4xl mt-3">Designed around everyday work.</h2>{workflows.map(([file,t,d],i)=><article key={file} className="grid lg:grid-cols-2 gap-10 items-center py-12 border-b border-line last:border-0"><div className={i%2?'lg:order-2':''}><h3 className="font-display text-3xl">{t}</h3><p className="text-ink-soft text-lg mt-4">{d}</p><Link href="/solutions" className="inline-block mt-5 font-semibold text-[#087f83] underline">Explore solutions</Link></div><div className="min-w-0"><ProductPreview file={file}/></div></article>)}</div></section>
 <section className="max-w-content mx-auto px-6 py-20"><p className="text-sm font-semibold uppercase tracking-widest text-[#087f83]">Who we serve</p><h2 className="font-display text-4xl mt-3">Built for businesses that manage people.</h2><div className="grid sm:grid-cols-3 gap-5 mt-8">{[['Healthcare & home care','Organize workforce credentials and documents.','/healthcare'],['Small businesses','Move beyond scattered spreadsheets and files.','/other-industries'],['Multi-location organizations','Keep requirements visible across teams and sites.','/industries']].map(([t,d,href])=><Link key={t} href={href} className="border border-line rounded-xl p-6 hover:border-[#087f83]"><h3 className="font-display text-xl">{t}</h3><p className="text-ink-soft mt-3">{d}</p><span className="block mt-5 text-[#087f83] font-semibold">Learn more →</span></Link>)}</div></section>
 <section className="bg-[#10254a] text-white"><div className="max-w-content mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center"><div><p className="text-sm uppercase tracking-widest text-[#9fe2db]">Built with a purpose</p><h2 className="font-display text-4xl mt-4">We built the software we needed ourselves.</h2></div><p className="text-lg leading-relaxed text-white/90">Selko began inside a working healthcare business in Tulsa, Oklahoma. The daily challenge of tracking employee paperwork inspired a simpler way to manage workforce requirements.</p></div></section>
 <section className="max-w-content mx-auto px-6 py-20 grid md:grid-cols-2 gap-8 items-center"><div><p className="text-sm font-semibold uppercase tracking-widest text-[#087f83]">Straightforward pricing</p><h2 className="font-display text-4xl mt-3">One core platform. No complicated feature tiers.</h2><p className="text-ink-soft mt-4">Pricing based on active tracked employees, with free admin-only accounts. Contact us to discuss your organization.</p></div><div className="border border-line rounded-xl p-8"><h3 className="font-display text-2xl">Find the right fit for your team.</h3><p className="mt-3 text-ink-soft">Final rates and introductory offers are under review.</p><a href="mailto:info@selko360.com?subject=Selko%20pricing" className="inline-block bg-[#10254a] text-white rounded-lg px-6 py-3 mt-6">Discuss pricing</a></div></section>
 <section className="bg-[#f1f7f7] text-center px-6 py-16"><h2 className="font-display text-4xl">Make room for more important work.</h2><Link href="/subscribe" className="inline-block bg-[#10254a] text-white rounded-lg px-6 py-3 mt-6 font-semibold">Request a demo</Link></section>
 </main><Footer/></>;
}
