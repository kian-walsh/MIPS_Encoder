import { BitString } from "./bitstrings.js";
import { MIPS32_INSTR_REFERENCE } from "./mips_instruction_set.js";
export type Register = BitString<5>;
export type Opcode = BitString<6>;
/**
 * Defines an instance of an instruction, with defined values (such as rs, rt or imm)
 */
export declare abstract class MIPS32_INSTRUCTION_INSTANCE {
    /**
     * 6-character bitstring representing the opcode of this instruction
     */
    opcode: BitString<6>;
    /**
     * Reference to the entry in the MIPS ISA for this specific instruction
     */
    protected reference: MIPS32_INSTR_REFERENCE | undefined;
    /**
     * Construct the basic structure of a MIPS instruction.
     */
    constructor(op: BitString<6>, funct?: BitString<6>);
    /**
     * Print out the MIPS instruction as plain text
     */
    abstract toString(): string;
    /**
     * Convert the MIPS instruction back to a 32 character bitstream
     */
    abstract toBitString(): BitString<32>;
}
/**
 * Respesentation of a specficic MIPS R_TYPE Instruction
 */
export declare class MIPS32_R_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    rs: BitString<5>;
    rt: BitString<5>;
    rd: BitString<5>;
    shamt: BitString<5>;
    funct: BitString<6>;
    constructor(opcode: Opcode, rs: Register, rd: Register, rt: Register, shamt: BitString<5>, funct: BitString<6>);
    toString(): string;
    toBitString(): BitString<32>;
}
export declare class MIPS32_I_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    rs: Register;
    rt: Register;
    imm: BitString<16>;
    constructor(opcode: Opcode, rs: Register, rt: Register, imm: BitString<16>);
    toString(): string;
    toBitString(): BitString<32>;
}
export declare class MIPS32_J_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    addr: BitString<26>;
    constructor(opcode: Opcode, addr: BitString<26>);
    toString(pc?: BitString<32>): string;
    toBitString(): BitString<32>;
}
/**
 * Fetch and Decode a MIPS 32 Bit instruction from a 32 character BitStream
 */
export declare function fromBitString(input: BitString<32>): MIPS32_INSTRUCTION_INSTANCE;
export declare function fromString(input: string): MIPS32_INSTRUCTION_INSTANCE | undefined;
//# sourceMappingURL=mips_types.d.ts.map