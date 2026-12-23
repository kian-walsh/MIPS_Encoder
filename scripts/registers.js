"use strict";
/**
 * Contains all Logic for Displaying and Converting Register Values
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.REGISTERS = void 0;
exports.getRegisterString = getRegisterString;
exports.getRegisterFromString = getRegisterFromString;
exports.REGISTERS = new Array("zero", "at", "v0", "v1", "a0", "a1", "a2", "a3", "t0", "t1", "t2", "t3", "t4", "t5", "t6", "t7", "s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "t8", "t9", "k0", "k1", "gp", "sp", "fp", "ra");
function getRegisterString(value) {
    let val = -1;
    if (typeof value === "number") {
        val = value;
    }
    else {
        val = value.toUnsigned().toNumber();
    }
    if (Number.isInteger(val) && val >= 0 && val < 32) {
        return "$" + exports.REGISTERS[val];
    }
    else {
        console.error(`Cannot Convert ${val} to Register.`);
        return "$UNKNOWN";
    }
}
function getRegisterFromString() {
    //TODO IMPLEMENT
}
//# sourceMappingURL=registers.js.map