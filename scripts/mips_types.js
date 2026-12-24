import { BitString } from "./bitstrings.js";
import { MIPS_32_INSTRUCTION_SET } from "./mips_instruction_set.js";
import { getRegisterString } from "./registers.js";
/**
 * Defines an instance of an instruction, with defined values (such as rs, rt or imm)
 */
export class MIPS32_INSTRUCTION_INSTANCE {
    /**
     * 6-character bitstring representing the opcode of this instruction
     */
    opcode;
    /**
     * Reference to the entry in the MIPS ISA for this specific instruction
     */
    reference;
    /**
     * Construct the basic structure of a MIPS instruction.
     */
    constructor(op, funct) {
        this.opcode = op;
        this.reference = getReference(op, funct);
    }
}
/**
 * Respesentation of a specficic MIPS R_TYPE Instruction
 */
export class MIPS32_R_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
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
        switch (this.reference.args.customPrint) {
            case "r_1arg":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs).toUpperCase()}, $${getRegisterString(this.rd).toUpperCase()}`;
            case "r_nores":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs).toUpperCase()}, $${getRegisterString(this.rt).toUpperCase()}`;
            case "r_1argnores":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs).toUpperCase()}`;
            case "r_shamt":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rd).toUpperCase()}, $${getRegisterString(this.rt).toUpperCase()}, $${getRegisterString(this.shamt).toUpperCase()}`;
            case "r_syscall":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs).toUpperCase()}`;
            case "r_mf":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rd).toUpperCase()}`;
            default:
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt).toUpperCase()}, $${getRegisterString(this.rs).toUpperCase()}, $${getRegisterString(this.rd).toUpperCase()}`;
        }
    }
    toBitString() {
        return new BitString(32, this.opcode.getValue() +
            this.rs.getValue() +
            this.rt.getValue() +
            this.rd.getValue() +
            this.shamt.getValue() +
            this.funct.getValue());
    }
}
export class MIPS32_I_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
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
        switch (this.reference.args.customPrint) {
            case "i_1arg": return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt).toUpperCase()}, ${this.imm.toSigned().toNumber()}`;
            case "i_mem": return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt).toUpperCase()} ${this.imm.toSigned().toNumber()}($${getRegisterString(this.rt).toUpperCase()})`;
            default: return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt).toUpperCase()}, $${getRegisterString(this.rs).toUpperCase()}, ${this.imm.toSigned().toNumber()}`;
        }
    }
    toBitString() {
        return new BitString(32, this.opcode.getValue() +
            this.rs.getValue() +
            this.rt.getValue() +
            this.imm.getValue());
    }
}
export class MIPS32_J_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE {
    addr;
    constructor(opcode, addr) {
        super(opcode);
        this.addr = addr;
    }
    toString(pc = new BitString(32, "00000000000000000000000000000000")) {
        //god I hate hexdecimal handling
        return `${this.reference?.mnemonic.toUpperCase()} 0x${(new BitString(32, `${pc.subString(0, 4).getValue()}${this.addr.getValue()}00`)).toHex()}`;
    }
    toBitString() {
        return new BitString(32, this.opcode.getValue() +
            this.addr.getValue());
    }
}
//export class MIPS32_FR_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{
//}
//export class MIPS32_FI_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{
//}
function getReference(opcode, funct) {
    let instr = MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode.toNumber() == opcode.toNumber());
    if (instr == undefined)
        throw new Error(`Unable to find Instruction with Opcode ${opcode.toHex()}`);
    else if (instr.type == "R_TYPE") {
        if (!funct)
            throw new Error(`Unable to resolve R Type Instruction without funct`);
        instr = MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode.toNumber() == opcode.toNumber() && (new BitString(6, ref.args.funct, "unsigned")).toNumber() == funct.toNumber());
        if (instr == undefined)
            throw new Error(`Unable to Find R-Type instruction with Opcode ${opcode.toHex()} and funct ${funct.toHex()}`);
    }
    return instr;
}
/**
 * Fetch and Decode a MIPS 32 Bit instruction from a 32 character BitStream
 */
export function fromBitString(input) {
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
        //case"FI_TYPE":
        //case"FR_TYPE":
    }
}
export function fromString(input) {
    return undefined;
}
//# sourceMappingURL=mips_types.js.map