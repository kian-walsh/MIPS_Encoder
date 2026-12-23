/**
 * File contains a nice generic bitstring implementation to avoid javascripts horrible, HORRIBLE numbers
 */
// 
/**
 * Extends the Typescript String class to support Signed and Unsigned Bitstrings of generic length.
 */
export class BitString {
    value;
    format;
    length;
    constructor(length, input, fmt = "signed") {
        if (!Number.isInteger(length) || length <= 0) {
            throw new Error(`BitString Error: Length must be a positive integer.`);
        }
        this.length = length;
        this.format = fmt;
        if (typeof input === "string") {
            if (!/^[01]+$/.test(input)) {
                throw new Error(`BitString Error: Invalid characters in sequence ${input}.`);
            }
            if (input.length !== length) {
                throw new Error(`BitString Error: Expected length ${length}, got ${input.length}.`);
            }
            if (fmt === "signed" && length < 2) {
                throw new Error(`BitString Error: Length of signed BitString must be at least 2.`);
            }
            this.value = input;
        }
        else {
            if (length > 32) {
                console.warn(`BitStrings of length greater than 32 are not supported.`);
            }
            if (fmt === "signed") {
                if (length < 2) {
                    throw new Error(`BitString Error: Length of signed BitString must be at least 2.`);
                }
                const min = -(2 ** (length - 1));
                const max = 2 ** (length - 1) - 1;
                if (input < min || input > max) {
                    throw new Error(`BitString Error: Value ${input} out of range for ${length}-bit signed integer.`);
                }
                this.value = (input >>> 0).toString(2).padStart(length, '0').slice(-length);
            }
            else {
                const max = 2 ** length - 1;
                if (input < 0 || input > max) {
                    throw new Error(`BitString Error: Value ${input} out of range for ${length}-bit unsigned integer.`);
                }
                this.value = input.toString(2).padStart(length, '0');
            }
        }
    }
    // Static factory for compile-time string length checking
    static fromString(length, str, fmt = "signed") {
        return new BitString(length, str, fmt);
    }
    /**
     * Get the length of this bitstring
     */
    getLength() {
        return this.length;
    }
    /**
     * Get the binary value of this bitstring
     */
    getValue() {
        return this.value;
    }
    /**
  * Convert BitString to Hexadecimal Representation. Does NOT include the 0x Prefix
  */
    toHex() {
        return parseInt(this.value, 2)
            .toString(16)
            .padStart(Math.ceil(this.length / 4), '0');
    }
    /**
     * Convert BitString to `number` Type
     */
    toNumber() {
        if (this.format === "unsigned") {
            return parseInt(this.value, 2);
        }
        else {
            const shift = 32 - this.length;
            return (parseInt(this.value, 2) << shift) >> shift;
        }
    }
    /*
    //TODO add SUBTRACT, OR SHIFT LEFT and SHIFT RIGHT
    public and(other: BitString<L>): BitString<L> {
        let result = '';
        for (let i = 0; i < this.length; i++) {
            result += this.value[i] === '1' && other.value[i] === '1' ? '1' : '0';
        }
        return new BitString<L>(this.length, result, this.format);
    }
    public add(other: BitString<L>): BitString<L> {
        let result = this.toNumber() + other.toNumber();
        return new BitString<L>(this.length, result, this.format)
    }
    */
    /**
     * Cast BitString to unsigned varient.
     */
    toUnsigned() {
        return new BitString(this.length, this.value, "unsigned");
    }
    /**
     * Cast BitString to a signed variant.
     */
    toSigned() {
        return new BitString(this.length, this.value, "signed");
    }
    /**
     * Extends BitString out by size places, substituting leading '0's into the most significance digits.
     */
    extend(size) {
        if (this.format == "signed")
            console.warn(`Unsigned Extention used on Signed Integer. 'signExtend()' strongly recommended instead`);
        let str = '';
        for (let i = 0; i < size; i++) {
            str += '0';
        }
        str += this.value;
        return new BitString(this.length + size, str, this.format);
    }
    /**
     * Extend Bitstring out size places, substituing leading digits with whichever was the most significant digit.
     */
    signExtend(size) {
        if (this.format == "unsigned")
            console.warn(`Signed Extention used on Unsigned Integer. 'extend()' strongly recommended instead`);
        let str = '';
        let val = this.value.at(0);
        for (let i = 0; i < size; i++) {
            str += val;
        }
        str += this.value;
        return BitString.fromString(this.length + size, str, this.format);
    }
    /**
     * Split a BitString into component substring between low and hi. Functions like `substring()`
     */
    subString(low, high) {
        if (low > high || low < 0 || high > this.length)
            throw new Error(`Bitstring Error : Invalid Substring bounds ${low},${high} on string of length ${this.length}`);
        return new BitString(high - low, this.value.substring(low, high), this.format);
    }
    static fromHex(input, size, fmt = "signed") {
        if (!/^(0x|0X)?[0-9A-Fa-f]+$/.test(input))
            throw new Error(`Bitstring Error : Invalid hex input ${input}`);
        return new BitString(size, parseInt(input.toLowerCase(), 16).toString(2).padStart(size, '0'), fmt);
    }
}
//# sourceMappingURL=bitstrings.js.map