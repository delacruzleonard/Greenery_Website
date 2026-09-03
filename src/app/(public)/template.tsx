import { PageFade } from "@/components/ui/PageFade";

export default function PublicTemplate({ children }: { children: React.ReactNode }) {
  return <PageFade>{children}</PageFade>;
}
