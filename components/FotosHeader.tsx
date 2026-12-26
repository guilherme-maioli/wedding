"use client";

import PageHeader from "./PageHeader";
import { useLanguage } from "@/context/LanguageContext";

export default function FotosHeader() {
  const { t } = useLanguage();
  return <PageHeader title={t("photos.title")}>{t("photos.description")}</PageHeader>;
}
