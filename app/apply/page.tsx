import { Suspense } from "react";
import { ApplicationForm } from "@/components/ApplicationForm";

export const metadata = {
  title: "프로그램 신청 | 이음 X 청춘아람",
};

export default function ApplyPage() {
  return (
    <Suspense fallback={null}>
      <ApplicationForm />
    </Suspense>
  );
}
