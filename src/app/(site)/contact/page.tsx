"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { cn } from "@/lib/cn";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = React.useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.ok) {
        setSubmitStatus("success");
        reset();
      } else {
        setSubmitStatus("error");
        setErrorMessage(
          result.error || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <PageHeader
        title="Contact"
        description="Questions about the program? Send us a message or email us"
      />

      {/* MAIN CONTENT */}
      <section className="border-b border-border bg-surface2 py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* LEFT: CONTACT INFO */}
            <div
              className="space-y-8">
              <div>
                <h2 className="mb-4 font-display text-2xl font-medium text-text">
                  Contact information
                </h2>
                <p className="mb-6 max-w-prose text-base leading-7 text-secondary">
                  Send us a message using the form, or reach out directly via email.
                  We typically respond within 3-5 business days.
                </p>
              </div>

              {/* Email Address */}
              <Card>
                <CardContent>
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <a
                        href="mailto:Darultahawiyyah@gmail.com"
                        className="break-all text-lg font-medium text-text transition-colors hover:text-gold hover:underline"
                      >
                        Darultahawiyyah@gmail.com
                      </a>
                      <p className="mt-1 text-sm text-muted">
                        Response time: 3-5 business days
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <p className="text-base leading-7 text-secondary">
                Ready to enroll?{" "}
                <Link href="/apply" className="text-gold underline underline-offset-4 hover:text-gold2">
                  Apply to the program
                </Link>
              </p>
            </div>

            {/* RIGHT: FORM */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you soon.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* SUCCESS BANNER */}
                    {submitStatus === "success" && (
                      <div className="rounded-lg border border-success/40 bg-success/10 p-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-success" />
                          <div>
                            <p className="font-medium text-success">
                              Message sent
                            </p>
                            <p className="mt-1 text-sm text-success">
                              We'll be in touch with you soon
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ERROR BANNER */}
                    {submitStatus === "error" && (
                      <div className="rounded-lg border border-danger/40 bg-danger/10 p-4">
                        <div className="flex items-center gap-3">
                          <XCircle className="h-5 w-5 text-danger" />
                          <div>
                            <p className="font-medium text-danger">
                              Submission failed
                            </p>
                            <p className="mt-1 text-sm text-danger">
                              {errorMessage}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* NAME */}
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-text"
                      >
                        Name <span className="text-danger">*</span>
                      </label>
                      <input
                        {...register("name")}
                        id="name"
                        type="text"
                        disabled={isSubmitting}
                        className={cn(
                          "w-full rounded-lg border border-border bg-bg px-4 py-3 text-text transition-colors",
                          "focus:border-gold",
                          "disabled:opacity-50 disabled:cursor-not-allowed",
                          errors.name && "border-danger"
                        )}
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-danger">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* EMAIL */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-text"
                      >
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        {...register("email")}
                        id="email"
                        type="email"
                        disabled={isSubmitting}
                        className={cn(
                          "w-full rounded-lg border border-border bg-bg px-4 py-3 text-text transition-colors",
                          "focus:border-gold",
                          "disabled:opacity-50 disabled:cursor-not-allowed",
                          errors.email && "border-danger"
                        )}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-danger">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* SUBJECT */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-medium text-text"
                      >
                        Subject <span className="text-danger">*</span>
                      </label>
                      <input
                        {...register("subject")}
                        id="subject"
                        type="text"
                        disabled={isSubmitting}
                        className={cn(
                          "w-full rounded-lg border border-border bg-bg px-4 py-3 text-text transition-colors",
                          "focus:border-gold",
                          "disabled:opacity-50 disabled:cursor-not-allowed",
                          errors.subject && "border-danger"
                        )}
                      />
                      {errors.subject && (
                        <p className="mt-1 text-sm text-danger">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>

                    {/* MESSAGE */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-text"
                      >
                        Message <span className="text-danger">*</span>
                      </label>
                      <textarea
                        {...register("message")}
                        id="message"
                        rows={6}
                        disabled={isSubmitting}
                        className={cn(
                          "w-full rounded-lg border border-border bg-bg px-4 py-3 text-text transition-colors",
                          "focus:border-gold",
                          "disabled:opacity-50 disabled:cursor-not-allowed",
                          "resize-none",
                          errors.message && "border-danger"
                        )}
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-danger">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* SUBMIT BUTTON */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ SECTION */}
      <section className="border-b border-border bg-bg py-16 md:py-24">
        <Container>
          <div
            className="max-w-4xl">
            <Divider className="mb-12" />
            <h2 className="mb-8 font-display text-2xl font-medium text-text">
              Quick questions
            </h2>
            <Accordion>
              <AccordionItem title="How do I enroll?">
                Use the{" "}
                <Link
                  href="/apply"
                  className="text-gold transition-colors hover:text-gold2 hover:underline"
                >
                  Apply page
                </Link>
                ; we'll follow up by email.
              </AccordionItem>
              <AccordionItem title="Is the program online?">
                Partly. Monday and Tuesday classes are online, and Saturday classes are in person at Masjid Ḥanafiyyah. See the{" "}
                <Link href="/schedule" className="text-gold underline underline-offset-4 hover:text-gold2">
                  schedule
                </Link>
                .
              </AccordionItem>
              <AccordionItem title="What if I'm not sure yet?">
                Apply and note your situation; we'll guide you.
              </AccordionItem>
            </Accordion>
          </div>
        </Container>
      </section>
    </div>
  );
}
