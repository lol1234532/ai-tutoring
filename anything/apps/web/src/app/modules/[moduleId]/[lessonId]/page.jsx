import { ArrowLeft } from "lucide-react";
import AppShell from "@/components/AppShell";
import LessonReader from "@/components/LessonReader";
import { courseTitle, modules } from "@/data/courseContent";
import { getLessonPlaybook } from "@/data/playbooks";

function findLesson(moduleId, lessonId) {
  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) {
    return { mod: null, lesson: null };
  }
  const lesson = mod.lessons.find((l) => l.id === lessonId) || null;
  return { mod, lesson };
}

export default function LessonPage({ params }) {
  const moduleId = params?.moduleId;
  const lessonId = params?.lessonId;

  const { mod, lesson } = findLesson(moduleId, lessonId);
  const playbook = mod && lesson ? getLessonPlaybook(mod.id, lesson.id) : null;

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/modules", label: "Modules" },
    { href: "/templates", label: "Templates" },
    { href: "/checklist", label: "Checklist" },
  ];

  const pageTitle = lesson ? lesson.title : "Lesson not found";

  return (
    <AppShell title={courseTitle} navItems={navItems} surface="ghost">
      {mod && lesson && playbook ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 rounded-[28px] border border-white/60 bg-white/55 p-5 shadow-lg shadow-indigo-500/10 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:p-6">
            <div className="min-w-0">
              <a
                href={`/modules/${mod.id}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 transition hover:text-zinc-950"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to {mod.title}
              </a>
              <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950 md:text-3xl">
                {pageTitle}
              </h1>
              <p className="mt-2 text-sm leading-6 text-zinc-700">
                {lesson.blurb}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                href="/templates"
                className="inline-flex items-center justify-center rounded-2xl border border-white/70 bg-white/60 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm backdrop-blur-xl transition hover:bg-white"
              >
                Templates
              </a>
              <a
                href="/checklist"
                className="inline-flex items-center justify-center rounded-2xl bg-zinc-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/15 ring-1 ring-white/10 transition hover:bg-zinc-900"
              >
                Checklist
              </a>
            </div>
          </div>

          <LessonReader
            moduleId={mod.id}
            lessonId={lesson.id}
            modTitle={mod.title}
            playbook={playbook}
          />
        </div>
      ) : (
        <div className="rounded-[28px] border border-white/60 bg-white/55 p-6 shadow-lg backdrop-blur-xl">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Lesson not found
          </h1>
          <p className="mt-2 text-sm leading-6 text-zinc-700">
            That lesson doesn’t exist yet, or content hasn’t been attached. Go
            back to the modules list.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <a
              href="/modules"
              className="inline-flex items-center justify-center rounded-2xl bg-zinc-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-900"
            >
              Back to modules
            </a>
            {mod ? (
              <a
                href={`/modules/${mod.id}`}
                className="inline-flex items-center justify-center rounded-2xl border border-white/70 bg-white/60 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm backdrop-blur-xl transition hover:bg-white"
              >
                Back to {mod.title}
              </a>
            ) : null}
          </div>
        </div>
      )}
    </AppShell>
  );
}
