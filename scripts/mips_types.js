"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MIPS32_J_TYPE_INSTRUCTION_INSTANCE = exports.MIPS32_I_TYPE_INSTRUCTION_INSTANCE = exports.MIPS32_R_TYPE_INSTRUCTION_INSTANCE = exports.MIPS32_INSTRUCTION_INSTANCE = void 0;
exports.fromBitString = fromBitString;
const mips_instruction_set_1 = require("./mips_instruction_set");
const registers_1 = require("./registers");
/**
 * Defines an instance of an instruction, with defined values (such as rs, rt or imm)
 */
class MIPS32_INSTRUCTION_INSTANCE {
    /**
     * 6-character bitstring representing the opcode of this instruction
     */
    opcode;
    reference;
    constructor(op, funct) {
        this.opcode = op;
        this.reference = getReference(op, funct);
    }
}
exports.MIPS32_INSTRUCTION_INSTANCE = MIPS32_INSTRUCTION_INSTANCE;
/**
 * Respesentation of a specficic MIPS R_TYPE Instruction
 */
class MIPS32_R_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    rs;
    rt;
    rd;
    shamt;
    funct;
    constructor(opcode, rs, rd, rt, shamt, funct) {
        super(opcode, funct);
        this.rs = rs;
        this.rd = rd;
        this.rt = rt;
        this.shamt = shamt;
        this.funct = funct;
    }
    toString() {
        return `${this.reference?.mnemonic.toUpperCase()} $${(0, registers_1.getRegisterString)(this.rt).toUpperCase()}, $${(0, registers_1.getRegisterString)(this.rs).toUpperCase()}, $${(0, registers_1.getRegisterString)(this.rd).toUpperCase()}`;
    }
}
exports.MIPS32_R_TYPE_INSTRUCTION_INSTANCE = MIPS32_R_TYPE_INSTRUCTION_INSTANCE;
class MIPS32_I_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    rs;
    rt;
    imm;
    constructor(opcode, rs, rt, imm) {
        super(opcode);
        this.rs = rs;
        this.rt = rt;
        this.imm = imm;
    }
    toString() {
        return `${this.reference?.mnemonic.toUpperCase()} $${(0, registers_1.getRegisterString)(this.rt).toUpperCase()}, $${(0, registers_1.getRegisterString)(this.rs).toUpperCase()}, ${this.imm.toNumber()}`;
    }
}
exports.MIPS32_I_TYPE_INSTRUCTION_INSTANCE = MIPS32_I_TYPE_INSTRUCTION_INSTANCE;
class MIPS32_J_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    addr;
    constructor(opcode, addr) {
        super(opcode);
        this.addr = addr;
    }
    toString() {
        return "pluh";
    }
}
exports.MIPS32_J_TYPE_INSTRUCTION_INSTANCE = MIPS32_J_TYPE_INSTRUCTION_INSTANCE;
/**
 * Fetch and Decode a MIPS 32 Bit instruction from a 32 character BitStream
 */
function fromBitString(input) {
    let opcode = input.subString(0, 6);
    let instr = getReference(opcode, input.subString(26, 32));
    switch (instr.type) {
        case "R_TYPE":
            let funct = input.subString(26, 32);
            let rsr = input.subString(6, 11);
            let rtr = input.subString(11, 16);
            let rd = input.subString(16, 21);
            let shamt = input.subString(21, 26);
            return new MIPS32_R_TYPE_INSTRUCTION_INSTANCE(opcode, rsr, rtr, rd, shamt, funct);
        case "I_TYPE":
            let rsi = input.subString(6, 11);
            let rti = input.subString(11, 16);
            let imm = input.subString(16, 32);
            return new MIPS32_I_TYPE_INSTRUCTION_INSTANCE(opcode, rsi, rti, imm);
        case "J_TYPE":
            let addr = input.subString(6, 32);
            return new MIPS32_J_TYPE_INSTRUCTION_INSTANCE(opcode, addr);
    }
}
function getReference(opcode, funct) {
    let instr = mips_instruction_set_1.MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode.toNumber() == opcode.toNumber());
    if (instr == undefined)
        throw new Error(`Unable to find Instruction with Opcode ${opcode.toHex()}`);
    else if (instr.type == "R_TYPE") {
        if (!funct)
            throw new Error(`Unable to resolve R Type Instruction without funct`);
        instr = mips_instruction_set_1.MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode.toNumber() == opcode.toNumber() && ref.funct.toNumber() == funct.toNumber());
        if (instr == undefined)
            throw new Error(`Unable to Find R-Type instruction with Opcode ${opcode.toHex()} and funct ${funct.toHex()}`);
    }
    return instr;
}
//# sourceMappingURL=mips_types.js.map