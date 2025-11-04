export interface IFile {
  filename: string;
  path: string;
}

export interface IAttachmentsValit {
  academusoft: boolean;
  institutional: boolean;
  domain: boolean;
  app: boolean;
  all: boolean;
}

export interface IAttachment {
  filename: string; // Nombre del archivo
  path?: string; // Ruta al archivo en el sistema de archivos
  content?: string | Buffer; // Contenido del archivo (opcional)
  contentType?: string; // Tipo MIME del archivo (opcional)
  cid?: string; // Content-ID para incrustar imágenes en correos (opcional)
}
