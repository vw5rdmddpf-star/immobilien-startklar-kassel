import { sha256 } from "@/lib/crypto";
import { consentTexts } from "@/lib/consent-texts-client";

export { consentTexts };
export type ConsentKey = keyof typeof consentTexts;

export const consentHash = (k: ConsentKey) => sha256(consentTexts[k].text);
