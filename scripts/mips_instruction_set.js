"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MIPS_32_INSTRUCTION_SET = exports.MIPS32_INSTR_REFERENCE = void 0;
const bitstrings_1 = require("./bitstrings");
class MIPS32_INSTR_REFERENCE {
    name;
    mnemonic;
    type;
    opcode;
    funct;
    constructor(name, mnemonic, type, opcode, funct) {
        if (name)
            this.name = name;
        else
            throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Name must be provided.");
        if (mnemonic)
            this.mnemonic = mnemonic;
        else
            throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Mnemonic must be provided.");
        if (type)
            this.type = type;
        else
            throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Type must be provided.");
        if (opcode)
            this.opcode = new bitstrings_1.BitString(6, opcode, "unsigned");
        else
            throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Opcode must be provided.");
        if (funct)
            this.funct = new bitstrings_1.BitString(6, funct, "unsigned");
    }
}
exports.MIPS32_INSTR_REFERENCE = MIPS32_INSTR_REFERENCE;
exports.MIPS_32_INSTRUCTION_SET = [
    new MIPS32_INSTR_REFERENCE("add", "add", "R_TYPE", "000000", "100000"),
    new MIPS32_INSTR_REFERENCE("add immediate", "addi", "I_TYPE", "001000")
];
//# sourceMappingURL=mips_instruction_set.js.map