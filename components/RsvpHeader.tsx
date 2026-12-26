"use client";

import PageHeader from "./PageHeader";
import { useLanguage } from "@/context/LanguageContext";

export default function RsvpHeader() {
  const { t } = useLanguage();
  return <PageHeader title={t("rsvp.pageTitle")}>{t("rsvp.deadline")}</PageHeader>;
}
