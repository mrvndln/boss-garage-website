"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),

  phone: z.string().min(10, "Please enter a valid phone number."),

  vehicle: z.string().min(2, "Vehicle is required."),

  service: z.string().min(1, "Please select a service."),

  preferredSchedule: z.string().optional(),

  message: z.string().min(10, "Please enter your message."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),

    defaultValues: {
      fullName: "",
      phone: "",
      vehicle: "",
      service: "",
      preferredSchedule: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    try {
      setIsSubmitting(true);

      const response = await fetch("/api/inquiry", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Unable to submit inquiry.");
      }

      reset();

      alert("Your inquiry has been sent successfully.");
    } catch (error) {
      console.error(error);

      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    control,

    register,

    handleSubmit,

    errors,

    isSubmitting,

    onSubmit,
  };
}
