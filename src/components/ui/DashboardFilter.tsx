import { ChevronDown } from "lucide-react";
import SubmissionStatusSelect from "./SubmissionStatusSelect";

export default function DashboardFilter({ label, value = label, options, onChange }: { label: string; value?: string; options?: readonly string[]; onChange?: (value: string) => void }) {
  if (!options || !onChange) return <span className="dashboard-filter">{label}<ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" /></span>;
  return <SubmissionStatusSelect value={value} onChange={onChange} options={options} ariaLabel={label} />;
}
