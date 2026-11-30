import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { ContactSheetSection } from "@/components/ContactSheetSection";
import { DevelopingBathsSection } from "@/components/DevelopingBathsSection";
import { StoryAndLogSection } from "@/components/StoryAndLogSection";
import { CallSheetContact } from "@/components/CallSheetContact";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ContactSheetSection />
      <DevelopingBathsSection />
      <StoryAndLogSection />
      <CallSheetContact />
    </>
  );
}
