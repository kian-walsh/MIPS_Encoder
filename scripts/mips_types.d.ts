import { BitString } from "./bitstrings";
import { MIPS32_INSTR_REFERENCE } from "./mips_instruction_set";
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
    protected reference: MIPS32_INSTR_REFERENCE | undefined;
    constructor(op: BitString<6>, funct?: BitString<6>);
    abstract toString(): string;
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
}
export declare class MIPS32_I_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    rs: Register;
    rt: Register;
    imm: BitString<16>;
    constructor(opcode: Opcode, rs: Register, rt: Register, imm: BitString<16>);
    toString(): string;
}
export declare class MIPS32_J_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    addr: BitString<26>;
    constructor(opcode: Opcode, addr: BitString<26>);
    toString(): string;
}
/**
 * Fetch and Decode a MIPS 32 Bit instruction from a 32 character BitStream
 */
export declare function fromBitString(input: BitString<32>): MIPS32_INSTRUCTION_INSTANCE;
//# sourceMappingURL=mips_types.d.ts.map