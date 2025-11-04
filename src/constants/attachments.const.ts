import path from "path";
import { IFile } from "../interfaces/attachments.interface";

export const getAttachments = (id: string): IFile[] => {
  try {
    /**
     * Represents a collection of attachment groups, each containing a unique identifier
     * and an array of file objects. Each file object specifies the filename and its path.
     *
     * @constant
     * @type {Array<{ id: string; files: Array<{ filename: string; path: string }> }>}
     *
     * @property {string} id - A unique identifier for the group of attachments.
     * @property {Array<{ filename: string; path: string }>} files - An array of file objects.
     * @property {string} files[].filename - The name of the file to be attached.
     * @property {string} files[].path - The file system path or relative path to the file.
     */
    const attachments = [
      {
        id: "academusoftDocs",
        files: [
          {
            filename: "ConsultarusuarioAcademusoft.pdf",
            path: path.join(
              process.cwd(),
              "src/assets/pdf/ConsultarusuarioAcademusoft.pdf"
            ),
          },
          {
            filename: "IngresoAcademusoft.pdf",
            path: path.join(
              process.cwd(),
              "src/assets/pdf/IngresoAcademusoft.pdf"
            ),
          },
        ],
      },
      {
        id: "emailInstitutionalDocs",
        files: [
          {
            filename: "AdminGuide.pdf",
            path: "src/assets/pdf/AdminGuide.pdf",
          },
        ],
      },
    ];

    /*
  This block of code does not require any modifications. 
  Simply add new attachments to the section above as needed.
  */
    const attachmentGroup = attachments.find((group) => group.id === id);
    return attachmentGroup ? attachmentGroup.files : [];
  } catch (error) {
    console.error("Error getting attachments:", error);
    return [];
  }
};
