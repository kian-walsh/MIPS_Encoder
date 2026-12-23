/**
 * File contains a nice generic bitstring implementation to avoid javascripts horrible, HORRIBLE numbers
 */
type StringLength<S extends string, Count extends 0[] = []> = S extends `${string}${infer Rest}` ? StringLength<Rest, [...Count, 0]> : Count['length'];
type ValidBitString<S extends string, L extends number> = StringLength<S> extends L ? S : never;
/**
 * Extends the Typescript String class to support Signed and Unsigned Bitstrings of generic length.
 */
export declare class BitString<L extends number> {
    private value;
    private format;
    private readonly length;
    constructor(length: L, input: number, fmt?: "signed" | "unsigned");
    constructor(length: L, input: string, fmt?: "signed" | "unsigned");
    static fromString<L extends number, S extends string>(length: L, str: ValidBitString<S, L>, fmt?: "signed" | "unsigned"): BitString<L>;
    getLength(): L;
    getValue(): string;
    /**
  * Convert BitString to Hexadecimal Representation. Does NOT include the 0x Prefix
  */
    toHex(): string;
    /**
     * Convert BitString to `number` Type
     */
    toNumber(): number;
    /**
     *
     * @param other
     * @returns
     */
    and(other: BitString<L>): BitString<L>;
    add(other: BitString<L>): BitString<L>;
    /**
     * Cast BitString to unsigned varient.
     */
    toUnsigned(): BitString<L>;
    /**
     * Cast BitString to a signed variant.
     */
    toSigned(): BitString<L>;
    /**
     * Extends BitString out by size places, substituting leading '0's into the most significance digits
     */
    extend(size: number): BitString<number>;
    signExtend(size: number): BitString<number>;
    subString(low: number, high: number): BitString<number>;
}
export {};
//# sourceMappingURL=bitstrings.d.ts.map