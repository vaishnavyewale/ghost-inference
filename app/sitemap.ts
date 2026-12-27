import { origin, studies } from "./content";
export default function sitemap() {
  return [
    { url: origin + "/" },
    ...studies.map((p) => ({ url: origin + "/projects/" + p.slug })),
  ];
}
