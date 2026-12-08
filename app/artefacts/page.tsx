import { redirect } from "next/navigation";

/** Individual objects live at /artefacts/[slug]; the browsable index is the catalogue. */
export default function ArtefactsIndex() {
  redirect("/collections#catalogue");
}
