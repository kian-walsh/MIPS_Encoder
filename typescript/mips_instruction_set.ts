import { BitString } from "./bitstrings";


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

export const MIPS_32_INSTRUCTION_SET:MIPS32_INSTR_REFERENCE[] = [
   new MIPS32_INSTR_REFERENCE("add", "add", "R_TYPE", "000000", "100000"),
   new MIPS32_INSTR_REFERENCE("add immediate", "addi", "I_TYPE", "001000")
]