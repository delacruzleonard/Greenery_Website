import { StaffPageFade } from "@/components/ui/StaffPageFade";

export default function AdminTemplate({ children }: { children: React.ReactNode }) {
  return <StaffPageFade>{children}</StaffPageFade>;
}
