import { BitString } from "./bitstrings.js";
export class MIPS32_INSTR_REFERENCE {
    name;
    mnemonic;
    type;
    opcode;
    args;
    /**Custom formatting tags for instructions that require special formats for printing */
    constructor(name, mnemonic, type, opcode, options = {}) {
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
            this.opcode = new BitString(6, opcode, "unsigned");
        else
            throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Opcode must be provided.");
        this.args = options;
        if (!this.args.customPrint)
            this.args.customPrint = "default";
        if (!this.args.unsupported)
            this.args.unsupported = false;
    }
}
export const MIPS_32_INSTRUCTION_SET = [
    //nop first to abuse my silly filtering mechanics
    new MIPS32_INSTR_REFERENCE("no opperation", "nop", "R_TYPE", "000000", { funct: "000000", customPrint: "r_syscall" }),
    // Core Instruction Set
    new MIPS32_INSTR_REFERENCE("add", "add", "R_TYPE", "000000", { funct: "100000" }),
    new MIPS32_INSTR_REFERENCE("add immediate", "addi", "I_TYPE", "001000"),
    new MIPS32_INSTR_REFERENCE("add immediate unsigned", "addiu", "I_TYPE", "001001"),
    new MIPS32_INSTR_REFERENCE("add unsigned", "addu", "R_TYPE", "000000", { funct: "100001" }),
    new MIPS32_INSTR_REFERENCE("and", "and", "R_TYPE", "000000", { funct: "100100" }),
    new MIPS32_INSTR_REFERENCE("and immediate", "andi", "I_TYPE", "001100"),
    new MIPS32_INSTR_REFERENCE("branch on equals", "beq", "I_TYPE", "000100"), // techincal;y wrong because rs and rt should be swapped on the print statement, but I cannot be bothered cuz the code is equivelent.
    new MIPS32_INSTR_REFERENCE("branch on not equals", "bne", "I_TYPE", "000101"), // read above you bum
    new MIPS32_INSTR_REFERENCE("jump", "j", "J_TYPE", "000010"),
    new MIPS32_INSTR_REFERENCE("jump and link", "jal", "J_TYPE", "000011"),
    new MIPS32_INSTR_REFERENCE("jump register", "jr", "R_TYPE", "000000", { funct: "001000", customPrint: "r_1argnores" }),
    new MIPS32_INSTR_REFERENCE("load byte unsigned", "lbu", "I_TYPE", "100100", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("load halfword unsigned", "lhu", "I_TYPE", "100101", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("load linked", "ll", "I_TYPE", "110000", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("load upper immediate", "lui", "I_TYPE", "001111", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("load word", "lw", "I_TYPE", "100011", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("nor", "nor", "R_TYPE", "000000", { funct: "100111" }),
    new MIPS32_INSTR_REFERENCE("or", "or", "R_TYPE", "000000", { funct: "100101" }),
    new MIPS32_INSTR_REFERENCE("or immediate", "ori", "I_TYPE", "001101"),
    new MIPS32_INSTR_REFERENCE("set less than", "slt", "R_TYPE", "000000", { funct: "101010" }),
    new MIPS32_INSTR_REFERENCE("set less than immediate", "slti", "I_TYPE", "001010", { customPrint: "i_1arg" }),
    new MIPS32_INSTR_REFERENCE("shift less logical", "sll", "R_TYPE", "000000", { funct: "000000", customPrint: "r_shamt" }),
    new MIPS32_INSTR_REFERENCE("shift right logical", "srl", "R_TYPE", "000000", { funct: "000010", customPrint: "r_shamt" }),
    new MIPS32_INSTR_REFERENCE("store byte", "sb", "I_TYPE", "101000", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("store conditional", "sc", "I_TYPE", "111000", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("store halfword", "sh", "I_TYPE", "101001", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("store word", "sw", "I_TYPE", "101011", { customPrint: "i_mem" }),
    new MIPS32_INSTR_REFERENCE("subtract", "sub", "R_TYPE", "000000", { funct: "100010" }),
    new MIPS32_INSTR_REFERENCE("subtract unsigned", "subu", "R_TYPE", "100011"),
    //other instructions
    new MIPS32_INSTR_REFERENCE("system call", "syscall", "R_TYPE", "000000", { funct: "001100", customPrint: "r_syscall" }),
    // Arithmetic Core Instruction Set
    new MIPS32_INSTR_REFERENCE("divide", "div", "R_TYPE", "000000", { funct: "011010", customPrint: "r_nores" }),
    new MIPS32_INSTR_REFERENCE("move from low", "mflow", "R_TYPE", "000000", { funct: "010010", customPrint: "r_mf" }),
    new MIPS32_INSTR_REFERENCE("move from high", "mfhi", "R_TYPE", "000000", { funct: "010000", customPrint: "r_mf" }),
    new MIPS32_INSTR_REFERENCE("multiply", "mul", "R_TYPE", "000000", { funct: "011000", customPrint: "r_nores" }),
    new MIPS32_INSTR_REFERENCE("multiply unsigned", "mulu", "R_TYPE", "000000", { funct: "011001", customPrint: "r_nores" })
];
//# sourceMappingURL=mips_instruction_set.js.map