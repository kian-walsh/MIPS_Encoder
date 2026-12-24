/**
 * File contains functions & Objects that are Intended to Interact with the Console or Webpage
 */
import { BitString } from "./bitstrings.js";
import { fromBitString } from "./mips_types.js";
import { chunkString } from "./utils.js";
export function decodeSequence(input, format) {
    let str = "";
    switch (format) {
        case "binary":
            let instructions = chunkString(input);
            for (const instr of instructions) {
                try {
                    str += fromBitString(new BitString(32, instr, "unsigned")) + " \n";
                }
                catch (e) {
                    str += instr + "\n";
                    console.error(e);
                }
            }
            break;
        case "hex":
            let instrhex = chunkString(input, 8);
            for (const instr of instrhex) {
                try {
                    str += fromBitString(BitString.fromHex(instr, 32, "unsigned")) + "\n";
                }
                catch (e) {
                    str += instr + "\n";
                    console.error(e);
                }
            }
            break;
    }
    return str;
}
export function encodeSequence(input, format) {
    return "HAHA";
}
//#region EVENT LISTENERS
const leftEl = document.getElementById('leftBox');
const rightEl = document.getElementById('rightBox');
const formatForm = document.getElementById('formatForm');
let lastEdited = 'left';
function getSelectedFormat() {
    const checked = document.querySelector('input[name="format"]:checked');
    if (!(checked instanceof HTMLInputElement)) {
        return 'binary';
    }
    return checked.value === 'hex' ? 'hex' : 'binary';
}
if (!(leftEl instanceof HTMLTextAreaElement) || !(rightEl instanceof HTMLTextAreaElement)) {
    throw new Error('Expected #leftBox and #rightBox <textarea> elements to exist.');
}
const leftBox = leftEl;
const rightBox = rightEl;
function updateDecodedOutput() {
    lastEdited = 'left';
    const format = getSelectedFormat();
    try {
        rightBox.value = decodeSequence(leftBox.value, format);
    }
    catch (err) {
        rightBox.value = err instanceof Error ? err.message : 'Invalid input';
    }
}
function updateEncodedOutput() {
    lastEdited = 'right';
    const format = getSelectedFormat();
    try {
        leftBox.value = encodeSequence(rightBox.value, format);
    }
    catch (err) {
        leftBox.value = err instanceof Error ? err.message : 'Invalid input';
    }
}
function refreshFromLastEdited() {
    if (lastEdited === 'right') {
        updateEncodedOutput();
    }
    else {
        updateDecodedOutput();
    }
}
leftBox.addEventListener('input', updateDecodedOutput);
rightBox.addEventListener('input', updateEncodedOutput);
formatForm?.addEventListener('change', refreshFromLastEdited);
//#endregion
//# sourceMappingURL=main.js.map