import {
  Pill,
  Bandage,
  Apple,
  Heart,
  Baby,
  Activity,
  FolderTree,
} from "lucide-react";

export function CategoryIcon({
  slug,
  className = "h-5 w-5",
}: {
  slug?: string;
  className?: string;
}) {
  switch (slug) {
    case "prescription-chronic-care":
      return <Pill className={className} aria-hidden="true" />;
    case "fever-pain-first-aid":
      return <Bandage className={className} aria-hidden="true" />;
    case "vitamins-nutrition":
      return <Apple className={className} aria-hidden="true" />;
    case "personal-skin-care":
      return <Heart className={className} aria-hidden="true" />;
    case "mother-baby-care":
      return <Baby className={className} aria-hidden="true" />;
    case "home-health-devices":
      return <Activity className={className} aria-hidden="true" />;
    default:
      return <FolderTree className={className} aria-hidden="true" />;
  }
}
