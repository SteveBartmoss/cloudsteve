
import * as path from 'node:path';

export class PathResolver {

    constructor(
        private readonly root: string
    ) {}

    public resolve(relativePath: string = ''): string {

        const normalized = path.resolve(
            this.root,
            relativePath
        );

        const isInsideRoot =
            normalized === this.root ||
            normalized.startsWith(this.root + path.sep);

        if (!isInsideRoot) {
            throw new Error('Ruta fuera del sistema de archivos');
        }

        return normalized;
    }
}
