import placeholders from "@/content/image-placeholders.json";

const blurMap = placeholders as Record<string, string>;

export function getImageBlur(src: string): string | undefined {
  const filename = src.split("/").pop();
  return filename ? blurMap[filename] : undefined;
}
