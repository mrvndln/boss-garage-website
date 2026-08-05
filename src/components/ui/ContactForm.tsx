"use client";

import { Controller } from "react-hook-form";

import Button from "@/components/ui/Button";

import { CONTACT_SERVICES } from "@/constants/contact";

import { useContactForm } from "@/hooks/useContactForm";

export default function ContactForm() {
  const { control, register, handleSubmit, errors, isSubmitting, onSubmit } =
    useContactForm();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-3xl border border-white/10 bg-zinc-900 p-8"
    >
      <div>
        <label className="mb-2 block text-sm font-medium">Full Name</label>

        <input
          {...register("fullName")}
          placeholder="Juan Dela Cruz"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-orange-500"
        />

        {errors.fullName && (
          <p className="mt-2 text-sm text-red-500">{errors.fullName.message}</p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Mobile Number
          </label>

          <input
            {...register("phone")}
            placeholder="+63 912 345 6789"
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-orange-500"
          />

          {errors.phone && (
            <p className="mt-2 text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Vehicle Make / Model
          </label>

          <input
            {...register("vehicle")}
            placeholder="Toyota Fortuner"
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-orange-500"
          />

          {errors.vehicle && (
            <p className="mt-2 text-sm text-red-500">
              {errors.vehicle.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Service Needed</label>

        <Controller
          control={control}
          name="service"
          render={({ field }) => (
            <select
              {...field}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-orange-500"
            >
              <option value="">Select a service</option>

              {CONTACT_SERVICES.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          )}
        />

        {errors.service && (
          <p className="mt-2 text-sm text-red-500">{errors.service.message}</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Preferred Schedule
        </label>

        <input
          type="date"
          {...register("preferredSchedule")}
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-orange-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Message</label>

        <textarea
          {...register("message")}
          rows={6}
          placeholder="Tell us about your vehicle and the service you're looking for..."
          className="w-full resize-none rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-orange-500"
        />

        {errors.message && (
          <p className="mt-2 text-sm text-red-500">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending Inquiry..." : "Send Inquiry"}
      </Button>
    </form>
  );
}
