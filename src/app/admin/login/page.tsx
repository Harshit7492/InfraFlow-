// app/page.jsx (or page.tsx)

import LoginForm from "@/components/dashboard/admin/auth/LoginForm";

export const metadata = {
  title: "Dashboard | Your App Name",
  description: "User dashboard to manage bookings, services, and activity overview.",
  keywords: ["dashboard", "user panel", "services", "booking"],
  authors: [{ name: "Your Company Name" }],
  creator: "Your App Name",
  metadataBase: new URL("https://yourdomain.com"),
  openGraph: {
    title: "Dashboard | Your App Name",
    description: "Manage your services, bookings and account from your dashboard.",
    url: "https://yourdomain.com/dashboard",
    siteName: "Your App Name",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dashboard | Your App Name",
    description: "Access your dashboard and manage everything in one place.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function Page() {
  return (
    <main className="">
        <LoginForm/>
    </main>
  );
}

export default Page;
