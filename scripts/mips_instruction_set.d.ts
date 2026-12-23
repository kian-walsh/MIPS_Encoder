import { BitString } from "./bitstrings.js";
export declare class MIPS32_INSTR_REFERENCE {
    name: string;
    mnemonic: string;
    type: "R_TYPE" | "I_TYPE" | "J_TYPE";
    opcode: BitString<6>;
    funct?: BitString<6>;
    constructor(name: string, mnemonic: string, type: "R_TYPE" | "I_TYPE" | "J_TYPE", opcode: string, funct?: string);
}
export declare const MIPS_32_INSTRUCTION_SET: MIPS32_INSTR_REFERENCE[];
//# sourceMappingURL=mips_instruction_set.d.ts.map