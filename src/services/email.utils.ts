import { IAttachmentsValit, IFile } from "../interfaces/attachments.interface";
import { getAttachments } from "../constants/attachments.const";

/**
 * Generates a list of dynamic attachments based on the provided attachment validation object.
 *
 * @param filesAttachments - An object of type `AttachmentsValit` that specifies which types of attachments
 * should be included. Each key corresponds to a specific category of attachments.
 *
 * @returns An array of `fileI` objects representing the dynamically generated attachments.
 *
 * The function uses a mapping object to associate keys from the `AttachmentsValit` object
 * with specific attachment categories. For each key in the mapping, if the corresponding
 * value in `archivosAdjuntos` is truthy, the function retrieves the attachments for that
 * category using the `getAttachments` function and adds them to the resulting array.
 */
export function getDynamicAttachments(filesAttachments: IAttachmentsValit) {
  const dynamicAttachments: IFile[] = [];

  const attachmentMapping: Record<keyof IAttachmentsValit, string> = {
    academusoft: "academusoftDocs",
    institutional: "emailInstitutionalDocs",
    domain: "domainDocs",
    app: "appDocs",
    all: "allDocs",
  };

  Object.entries(attachmentMapping).forEach(([key, value]) => {
    if (filesAttachments[key as keyof IAttachmentsValit]) {
      dynamicAttachments.push(...getAttachments(value));
    }
  });

  return dynamicAttachments;
}
