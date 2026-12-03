import type { Metadata } from "next";
import AdminDashboard from "../components/sections/admin/Admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard | First Step Journey",
  description: "Manage demo service bookings.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
