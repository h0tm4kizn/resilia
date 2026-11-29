import { ChevronDown } from "lucide-react";

export default function DashboardFilter({ label }: { label: string }) {
  return <span className="dashboard-filter">{label}<ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" /></span>;
}
