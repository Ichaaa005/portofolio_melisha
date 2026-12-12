export type SocialPlatform =
  | "github"
  | "linkedin"
  | "instagram"
  | "website"
  | "email";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { platform: "github", label: "GitHub", href: "" },
  { platform: "linkedin", label: "LinkedIn", href: "" },
  { platform: "instagram", label: "Instagram", href: "" },
];
