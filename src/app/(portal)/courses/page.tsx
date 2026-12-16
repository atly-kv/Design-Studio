import type { Metadata } from "next"
import { PageHeader, PageShell } from "@/components/page-header"
import { CourseLibrary } from "@/components/courses/course-library"

export const metadata: Metadata = { title: "Courses" }

export default function CoursesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Learn"
        title="Courses the studio pays for."
      />
      <CourseLibrary />
    </PageShell>
  )
}
