import { BitString } from "./bitstrings";
import { fromBitString } from "./mips_types";

console.log(fromBitString(new BitString(32, "00000001001010100100000000100000", "unsigned")).toString());