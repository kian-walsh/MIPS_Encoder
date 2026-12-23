export function chunkString(str: string, size: number = 32): string[] {
    const cleanStr = str.replace(/\s+/g, ''); 
    const chunks: string[] = [];
    for (let i = 0; i < cleanStr.length; i += size) {
        chunks.push(cleanStr.slice(i, i + size));
    }
    return chunks
}