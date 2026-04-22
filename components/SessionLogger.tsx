"use client";

import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createSessionId } from "@/lib/session-tracker";
import { useSessionStore } from "@/lib/use-session-store";
import type { SessionCategory, WorkSession } from "@/types/session";
import { categoryLabels } from "@/lib/session-tracker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z
  .object({
    category: z.enum(["focused", "meeting", "planning", "support", "busywork", "distraction", "break"]),
    project: z.string().min(2, "Project is required"),
    notes: z.string().min(5, "Add enough notes to remember what happened"),
    startedAt: z.string().min(1),
    endedAt: z.string().min(1)
  })
  .refine((data) => new Date(data.endedAt).getTime() > new Date(data.startedAt).getTime(), {
    message: "End time must be after start time",
    path: ["endedAt"]
  });

function defaultStartedAt() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - 50);
  return format(now, "yyyy-MM-dd'T'HH:mm");
}

function defaultEndedAt() {
  return format(new Date(), "yyyy-MM-dd'T'HH:mm");
}

type FormData = z.infer<typeof formSchema>;

const categories: SessionCategory[] = [
  "focused",
  "planning",
  "support",
  "meeting",
  "busywork",
  "distraction",
  "break"
];

export function SessionLogger() {
  const addManualSession = useSessionStore((state) => state.addManualSession);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: "focused",
      project: "",
      notes: "",
      startedAt: defaultStartedAt(),
      endedAt: defaultEndedAt()
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    const started = new Date(values.startedAt);
    const ended = new Date(values.endedAt);
    const durationMinutes = Math.max(1, Math.round((ended.getTime() - started.getTime()) / (1000 * 60)));

    const session: WorkSession = {
      id: createSessionId(),
      category: values.category,
      project: values.project,
      notes: values.notes,
      startedAt: started.toISOString(),
      endedAt: ended.toISOString(),
      durationMinutes,
      source: "manual",
      createdAt: new Date().toISOString()
    };

    addManualSession(session);
    reset({
      category: "focused",
      project: "",
      notes: "",
      startedAt: defaultStartedAt(),
      endedAt: defaultEndedAt()
    });
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log Session Manually</CardTitle>
        <CardDescription>
          Capture meetings, context switching, or forgotten work blocks so your reports stay accurate.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="manual-category">Category</Label>
              <select
                id="manual-category"
                className="h-10 w-full rounded-md border border-[var(--border)] bg-[#0f141c] px-3 text-sm"
                {...register("category")}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {categoryLabels[category]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="manual-project">Project / Client</Label>
              <Input id="manual-project" placeholder="Internal sprint planning" {...register("project")} />
              {errors.project ? <p className="text-xs text-[var(--danger)]">{errors.project.message}</p> : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="manual-started">Start</Label>
              <Input id="manual-started" type="datetime-local" {...register("startedAt")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="manual-ended">End</Label>
              <Input id="manual-ended" type="datetime-local" {...register("endedAt")} />
              {errors.endedAt ? <p className="text-xs text-[var(--danger)]">{errors.endedAt.message}</p> : null}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="manual-notes">What happened in this block?</Label>
            <Textarea
              id="manual-notes"
              placeholder="Reviewed PR comments, fixed failing tests, then got pulled into a support call."
              {...register("notes")}
            />
            {errors.notes ? <p className="text-xs text-[var(--danger)]">{errors.notes.message}</p> : null}
          </div>

          <Button type="submit" disabled={isSubmitting}>
            Save Manual Session
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
