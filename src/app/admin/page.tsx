import { PrismaClient } from "@prisma/client";
import { Users, FileText, CheckCircle2, AlertCircle, Phone, Mail, Building, MapPin, Search, Calendar, ChevronDown, Download } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

const prisma = new PrismaClient();

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  
  // Basic Security Check via URL Parameter (For demonstration)
  // In production, this should be replaced by NextAuth or standard session cookies.
  if (resolvedParams.key !== process.env.ADMIN_PASSWORD) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans">
        <div className="bg-white p-10 rounded-lg shadow-md border border-slate-200 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-slate-800 mb-2">Access Denied</h1>
          <p className="text-slate-500 text-sm mb-6">You must provide the secure administrative key to access the consultation pipeline.</p>
          <Link href="/" className="text-sm font-semibold text-[var(--color-primary)]">Return to Homepage</Link>
        </div>
      </div>
    );
  }

  // Fetch Enquiries
  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: 'desc' }
  });

  // Calculate Statistics
  const total = enquiries.length;
  const unread = enquiries.filter(e => e.status === "Unread").length;
  const scheduled = enquiries.filter(e => e.status === "Scheduled").length;
  
  // Basic Analytics
  const topDistricts = enquiries.reduce((acc, curr) => {
    if (curr.district) {
      acc[curr.district] = (acc[curr.district] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
  
  const topDistrict = Object.entries(topDistricts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20">
      
      {/* Admin Header */}
      <div className="bg-[var(--color-secondary)] text-white pt-8 pb-16 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-[var(--color-primary)] flex items-center justify-center p-1">
                <div className="w-full h-full bg-white rounded-full"></div>
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold tracking-tight">Internal Enquiry Dashboard</h1>
                <p className="text-[10px] text-[var(--color-primary)] font-bold uppercase tracking-widest">Political Impact Administration</p>
              </div>
            </div>
            <Link href="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Exit to Live Site
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 -mt-8 relative z-10">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Consultations", value: total.toString(), icon: Users, color: "text-[var(--color-primary)]" },
            { label: "Action Required (Unread)", value: unread.toString(), icon: AlertCircle, color: "text-amber-500" },
            { label: "Scheduled Meetings", value: scheduled.toString(), icon: Calendar, color: "text-emerald-500" },
            { label: "High Interest District", value: topDistrict, icon: MapPin, color: "text-[var(--color-secondary)]" },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</h3>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-3xl font-serif font-bold text-slate-800">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          
          {/* Table Toolbar */}
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="font-serif text-xl font-bold text-[var(--color-secondary)]">Lead Pipeline</h2>
            <div className="flex gap-4 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Search by name, org or district..." className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]" />
              </div>
              <button className="px-4 py-2 border border-slate-200 text-slate-600 rounded-md text-sm font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2 shrink-0">
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="p-4">Date</th>
                  <th className="p-4">Profile</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Request</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-slate-500 font-light">
                      No consultation requests found.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enquiry) => (
                    <tr key={enquiry.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 text-slate-500 whitespace-nowrap">
                        {new Date(enquiry.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-slate-800">{enquiry.name || "Anonymous"}</div>
                        {enquiry.organization && <div className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Building className="w-3 h-3" /> {enquiry.organization}</div>}
                      </td>
                      <td className="p-4 space-y-1">
                        {enquiry.phone && <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {enquiry.phone}</div>}
                        {enquiry.email && <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {enquiry.email}</div>}
                      </td>
                      <td className="p-4">
                        <div className="text-sm font-medium text-slate-700">{enquiry.district || "N/A"}</div>
                        <div className="text-xs text-slate-500">{enquiry.constituency}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-xs font-bold text-slate-700 max-w-xs truncate" title={enquiry.message || ""}>{enquiry.message || "No message"}</div>
                        <div className="text-xs text-[var(--color-primary)] mt-1 font-semibold">{enquiry.meetingPref}</div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          enquiry.status === 'Unread' ? 'bg-amber-100 text-amber-700' :
                          enquiry.status === 'Scheduled' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {enquiry.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="text-[var(--color-primary)] text-xs font-bold uppercase tracking-wider hover:underline">View Details</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
