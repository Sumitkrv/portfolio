import { createShareImage } from "@/lib/share-image";

export const dynamic = "force-static";

export function GET() {
  return createShareImage();
}
