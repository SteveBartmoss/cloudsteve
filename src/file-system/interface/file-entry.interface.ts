export interface FileEntry {
    name: string;
    path: string;
    type: 'file' | 'directory';
    size: number;
    extension: string | null;
    createdAt: Date;
    modifiedAt: Date;
}