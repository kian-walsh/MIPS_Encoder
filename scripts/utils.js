export function chunkString(str, size = 32) {
    const cleanStr = str.replace(/\s+/g, '');
    const chunks = [];
    for (let i = 0; i < cleanStr.length; i += size) {
        chunks.push(cleanStr.slice(i, i + size));
    }
    return chunks;
}
//# sourceMappingURL=utils.js.map