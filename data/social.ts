import { Github, Linkedin, Mail } from "lucide-react";

export const contactEmail = "davidsajitz@gmail.com";

export const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/dasajton",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/david-sajitz-748b831a4",
    icon: Linkedin,
  },
  {
    name: "E-Mail",
    href: `mailto:${contactEmail}`,
    icon: Mail,
  },
] as const;
