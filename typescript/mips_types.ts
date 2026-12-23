import { BitString } from "./bitstrings";
import { MIPS_32_INSTRUCTION_SET } from "./mips_instruction_set";
import { getRegisterString } from "./registers";


export type Register = BitString<5>;
export type Opcode = BitString<6>;

/**
 * Defines a reference to the MIPS ISA for a specific instruction, such as name, description and opcode.
 */
export class MIPS32_INSTR_REFERENCE{
    name:string;
    mnemonic:string;
    type:"R_TYPE" | "I_TYPE" | "J_TYPE";
    opcode:BitString<6>;
    funct?:BitString<6>;


    constructor(name:string, mnemonic:string, type:"R_TYPE" | "I_TYPE" | "J_TYPE", opcode:string, funct?:string){
            if (name) this.name = name;
            else throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Name must be provided.")
            if (mnemonic) this.mnemonic = mnemonic;
            else throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Mnemonic must be provided.")
            if(type) this.type = type;
            else throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Type must be provided.")
            if(opcode) this.opcode = new BitString(6,opcode,"unsigned")
            else throw new Error("Invalid constructor parameters for MIPS32 INSTR REF: Opcode must be provided.")
            if(funct) this.funct = new BitString(6, funct, "unsigned")
    }
    
}
/**
 * Defines an instance of an instruction, with defined values (such as rs, rt or imm)
 */
export abstract class MIPS32_INSTRUCTION_INSTANCE{
    /**
     * 6-character bitstring representing the opcode of this instruction
     */
    public opcode:BitString<6>;
    protected reference:MIPS32_INSTR_REFERENCE | undefined;
    constructor(op:BitString<6>){
        this.opcode = op;
        let ref = MIPS_32_INSTRUCTION_SET.filter((instrRef) => instrRef.opcode == this.opcode);
        if (ref.length < 0) throw new Error(`ISA Implementation incomplete. unable to find instruction with opcode ${this.opcode}`);
        this.reference = ref[0]!;
    }
    abstract toString():string;
    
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
        super(opcode);
        this.rs = rs;
        this.rd = rd;
        this.rt = rt;
        this.shamt = shamt;
        this.funct = funct;
        let ref = MIPS_32_INSTRUCTION_SET.filter((instrRef) => instrRef.opcode == this.opcode && instrRef.type == "R_TYPE" && instrRef.funct == this.funct);
        if (ref.length != 0) throw new Error(`ISA Implementation incomplete. unable to find instruction with opcode ${this.opcode}`);
        this.reference = ref[0];

    }

    toString(): string {
        return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rd)!.toUpperCase()}, $${getRegisterString(this.rd)!.toUpperCase()}, $${getRegisterString(this.rt)!.toUpperCase()}`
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
        return `${this.reference?.mnemonic.toUpperCase()} $${getRegisterString(this.rt)!.toUpperCase()}, $${getRegisterString(this.rs)!.toUpperCase()}, ${this.imm.toNumber()}`
    }
}
export class MIPS32_J_TYPE_INSTRUCTION_INSTANCE extends MIPS32_INSTRUCTION_INSTANCE{
    addr:BitString<26>
    constructor(opcode:Opcode, addr:BitString<26>){
        super(opcode);
        this.addr = addr;
    }
    toString(): string {
        return "pluh"
    }

}

/**
 * Fetch and Decode a MIPS 32 Bit instruction from a 32 character BitStream
 */
export function fromBitString(input:BitString<32>, type:"R_TYPE"):MIPS32_INSTRUCTION_INSTANCE{
    let opcode:Opcode = input.subString(0, 6) as Opcode;
    let instr = MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode == opcode);
    if(instr == undefined) throw new Error(`Unable to find Instruction with Opcode ${opcode.toHex()}`);
    else if (instr.type == "R_TYPE"){
        let funct:BitString<6> = input.subString(26, 32) as BitString<6>;
        instr = MIPS_32_INSTRUCTION_SET.find((ref) => ref.opcode == opcode && ref.funct == funct)
        if(instr == undefined) throw new Error(`Unable to Find R-Type instruction with Opcode ${opcode.toHex()} and funct ${funct.toHex()}`);
    }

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
    }
    }

