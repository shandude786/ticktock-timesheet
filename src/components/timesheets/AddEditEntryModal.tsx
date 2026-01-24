"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal, Button, Select, Textarea, HoursInput } from "@/components/ui";
import { TimesheetEntry, ModalMode, SelectOption } from "@/types";
import { PROJECTS, WORK_TYPES } from "@/constants";
import { Info } from "lucide-react";

// Validation schema
const entrySchema = z.object({
  projectId: z.string().min(1, "Please select a project"),
  workType: z.string().min(1, "Please select type of work"),
  taskDescription: z.string().min(1, "Task description is required"),
  hours: z.coerce
    .number()
    .min(1, "Hours must be at least 1")
    .max(24, "Hours cannot exceed 24"),
});

type EntryFormValues = z.infer<typeof entrySchema>;

interface AddEditEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: ModalMode;
  entry?: TimesheetEntry;
  date: string;
  weekId: string;
  onSubmit: (data: EntryFormValues) => Promise<void>;
}

export default function AddEditEntryModal({
  isOpen,
  onClose,
  mode,
  entry,
  date,
  weekId,
  onSubmit,
}: AddEditEntryModalProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof entrySchema>>({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      projectId: "",
      workType: "",
      taskDescription: "",
      hours: 4,
    },
  });

  // Reset form when modal opens/closes or entry changes
  useEffect(() => {
    if (isOpen) {
      if (mode === "edit" && entry) {
        reset({
          projectId: entry.projectId,
          workType: entry.workType,
          taskDescription: entry.taskDescription,
          hours: entry.hours,
        });
      } else {
        reset({
          projectId: "",
          workType: "",
          taskDescription: "",
          hours: 4,
        });
      }
    }
  }, [isOpen, mode, entry, reset]);

  const handleFormSubmit = async (data: z.input<typeof entrySchema>) => {
    const parsed = entrySchema.parse(data);
    await onSubmit(parsed);
    onClose();
  };

  // Convert options to SelectOption format
  const projectOptions: SelectOption[] = PROJECTS.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  const workTypeOptions: SelectOption[] = WORK_TYPES.map((w) => ({
    value: w.id,
    label: w.label,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "add" ? "Add New Entry" : "Edit Entry"}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Project Select */}
        <div>
          <div className="flex items-center gap-1 mb-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Select Project *
            </label>
            <Info className="w-4 h-4 text-gray-400" />
          </div>
          <Select
            {...register("projectId")}
            options={projectOptions}
            placeholder="Project Name"
            error={errors.projectId?.message}
          />
        </div>

        {/* Work Type Select */}
        <div>
          <div className="flex items-center gap-1 mb-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Type of Work *
            </label>
            <Info className="w-4 h-4 text-gray-400" />
          </div>
          <Select
            {...register("workType")}
            options={workTypeOptions}
            placeholder="Select type"
            error={errors.workType?.message}
          />
        </div>

        {/* Task Description */}
        <Textarea
          label="Task description *"
          placeholder="Write text here ..."
          rows={4}
          {...register("taskDescription")}
          error={errors.taskDescription?.message}
          helperText="A note for extra info"
        />

        {/* Hours Input */}
        <Controller
          name="hours"
          control={control}
          render={({ field }) => (
            <HoursInput
              label="Hours *"
              value={Number(field.value ?? 0)}
              onChange={(v) => field.onChange(Number(v))}
              min={1}
              max={24}
              error={errors.hours?.message}
            />
          )}
        />

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <Button type="submit" fullWidth isLoading={isSubmitting}>
            {mode === "add" ? "Add entry" : "Update entry"}
          </Button>
          <Button type="button" variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
