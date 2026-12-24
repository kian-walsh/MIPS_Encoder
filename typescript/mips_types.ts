import { BitString } from "./bitstrings.js";
import { MIPS32_INSTR_REFERENCE, MIPS_32_INSTRUCTION_SET } from "./mips_instruction_set.js";
import { getRegisterString } from "./registers.js";


export type Register = BitString<5>;
export type Opcode = BitString<6>;

/**
 * Defines an instance of an instruction, with defined values (such as rs, rt or imm)
 */
export abstract class MIPS32_INSTRUCTION_INSTANCE{
    /**
     * 6-character bitstring representing the opcode of this instruction
     */
    public opcode:BitString<6>;
    /**
     * Reference to the entry in the MIPS ISA for this specific instruction
     */
    protected reference:MIPS32_INSTR_REFERENCE | undefined;
    /**
     * Construct the basic structure of a MIPS instruction.
     */
    constructor(op:BitString<6>, funct?:BitString<6>){
        this.opcode = op;
        this.reference = getReference(op, funct);
    }
    /**
     * Print out the MIPS instruction as plain text
     */
    abstract toString():string;
    /**
     * Convert the MIPS instruction back to a 32 character bitstream
     */
    abstract toBitString():BitString<32>;
}
/**
 * Respesentation of a specficic MIPS R_TYPE Instruction
 */
export class MIPS32_R_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{
    rs:BitString<5>;
    rt:BitString<5>;
    rd:BitString<5>;
    shamt:BitString<5>;
    funct:BitString<6>;
    constructor(opcode:Opcode, rs:Register, rd:Register, rt:Register, shamt:BitString<5>, funct:BitString<6>){
        super(opcode, funct);
        this.rs = rs;
        this.rd = rd;
        this.rt = rt;
        this.shamt = shamt;
        this.funct = funct;
    }

    toString(): string {
        switch(this.reference!.args.customPrint!){
            case "r_1arg":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs)!.toUpperCase()}, $${getRegisterString(this.rd)!.toUpperCase()}`;
            case "r_nores":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs)!.toUpperCase()}, $${getRegisterString(this.rt)!.toUpperCase()}`;
            case "r_1argnores":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs)!.toUpperCase()}`;
            case "r_shamt":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rd)!.toUpperCase()}, $${getRegisterString(this.rt)!.toUpperCase()}, $${getRegisterString(this.shamt)!.toUpperCase()}`;
            case "r_syscall":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rs)!.toUpperCase()}`
            case "r_mf":
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rd)!.toUpperCase()}`
            default:
                return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt)!.toUpperCase()}, $${getRegisterString(this.rs)!.toUpperCase()}, $${getRegisterString(this.rd)!.toUpperCase()}`
        }
    }
    toBitString(): BitString<32> {
        return new BitString(32,
            this.opcode.getValue() + 
            this.rs.getValue() +
            this.rt.getValue() +
            this.rd.getValue() +
            this.shamt.getValue() +
            this.funct.getValue()
        );
    }
}
export class MIPS32_I_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{
    rs:Register;
    rt:Register;
    imm:BitString<16>;
    constructor(opcode:Opcode, rs:Register, rt:Register, imm:BitString<16>){
        super(opcode);
        this.rs = rs
        this.rt = rt
        this.imm = imm
    }
    toString(): string {
        switch(this.reference!.args!.customPrint){
            case "i_1arg": return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt).toUpperCase()}, ${this.imm.toSigned().toNumber()}`
            case "i_mem": return  `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt).toUpperCase()} ${this.imm.toSigned().toNumber()}($${getRegisterString(this.rt).toUpperCase()})`
            default: return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt)!.toUpperCase()}, $${getRegisterString(this.rs)!.toUpperCase()}, ${this.imm.toSigned().toNumber()}`
        }
    }
    toBitString(): BitString<32> {
        return new BitString(32, 
            this.opcode.getValue() +
            this.rs.getValue() + 
            this.rt.getValue() +
            this.imm.getValue()
        );
    }
}
export class MIPS32_J_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{
    addr:BitString<26>
    constructor(opcode:Opcode, addr:BitString<26>){
        super(opcode);
        this.addr = addr;
    }
    toString(pc:BitString<32> = new BitString(32, "00000000000000000000000000000000")): string {
        //god I hate hexdecimal handling
        return `${this.reference?.mnemonic.toUpperCase()} 0x${(new BitString(32,`${pc.subString(0, 4).getValue()}${this.addr.getValue()}00`)).toHex()}`
    }
    toBitString(): BitString<32> {
        return new BitString(32, 
            this.opcode.getValue() + 
            this.addr.getValue()
        );
    }

}
//export class MIPS32_FR_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{

//}
//export class MIPS32_FI_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{
    
//}
function getReference(opcode:Opcode, funct?:BitString<6>):MIPS32_INSTR_REFERENCE{
    let instr = MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode.toNumber() == opcode.toNumber());
    if(instr == undefined) throw new Error(`Unable to find Instruction with Opcode ${opcode.toHex()}`);
    else if (instr.type == "R_TYPE"){
        if(!funct) throw new Error(`Unable to resolve R Type Instruction without funct`)
        instr = MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode.toNumber() == opcode.toNumber() && (new BitString(6,ref.args.funct!, "unsigned")).toNumber() == funct.toNumber())
        if(instr == undefined) throw new Error(`Unable to Find R-Type instruction with Opcode ${opcode.toHex()} and funct ${funct.toHex()}`);
    }
    return instr;
}

/**
 * Fetch and Decode a MIPS 32 Bit instruction from a 32 character BitStream
 */
export function fromBitString(input:BitString<32>):MIPS32_INSTRUCTION_INSTANCE{
    let opcode = input.subString(0,6) as Opcode;
    let instr = getReference(opcode, input.subString(26, 32) as BitString<6>);

    switch(instr.type){
        case "R_TYPE":
            let funct:BitString<6> = input.subString(26, 32) as BitString<6>;
            let rsr:Register = input.subString(6, 11) as Register;
            let rtr:Register = input.subString(11, 16) as Register;
            let rd:Register = input.subString(16, 21) as Register;
            let shamt:BitString<5> = input.subString(21, 26) as BitString<5>;
            return new MIPS32_R_TYPE_INSTRUCTION_INSTANCE(opcode,rsr,rtr,rd,shamt,funct);
        case "I_TYPE":
            let rsi:Register = input.subString(6, 11) as Register;
            let rti:Register = input.subString(11, 16) as Register;
            let imm:BitString<16> = input.subString(16,32) as BitString<16>;
            return new MIPS32_I_TYPE_INSTRUCTION_INSTANCE(opcode,rsi,rti,imm);
        case"J_TYPE":
            let addr = input.subString(6,32) as BitString<26>;
            return new MIPS32_J_TYPE_INSTRUCTION_INSTANCE(opcode,addr);
        //case"FI_TYPE":
        //case"FR_TYPE":
    }
}
export function fromString(input:string):MIPS32_INSTRUCTION_INSTANCE | undefined{
    return undefined;
}
