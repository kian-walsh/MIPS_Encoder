import { BitString } from "./bitstrings.js";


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
   new MIPS32_INSTR_REFERENCE("add immediate", "addi", "I_TYPE", "001000"),
   new MIPS32_INSTR_REFERENCE("add immediate unsigned", "addiu", "I_TYPE", "001001"),
   new MIPS32_INSTR_REFERENCE("add unsigned", "addu", "R_TYPE", "000000", "100001"),
   new MIPS32_INSTR_REFERENCE("and", "and", "R_TYPE", "000000", "100100"),
   new MIPS32_INSTR_REFERENCE("and immediate", "andi", "I_TYPE", "001100"),
   new MIPS32_INSTR_REFERENCE("branch on equals", "beq", "I_TYPE", "000100"),
   new MIPS32_INSTR_REFERENCE("branch on not equals", "bne", "I_TYPE", "000101"),
   new MIPS32_INSTR_REFERENCE("jump", "j", "J_TYPE", "000010"),
   new MIPS32_INSTR_REFERENCE("jump and link", "jal", "J_TYPE", "000011"),
   new MIPS32_INSTR_REFERENCE("jump register", "jr", "R_TYPE", "000000", "001000"),
   new MIPS32_INSTR_REFERENCE("load byte unsigned", "lbu", "I_TYPE", "100100")
   
]