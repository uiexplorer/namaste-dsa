/**
 * Reverse bits of a given 32 bits signed integer.
 */

function reverseBits(n) {
  let binary = '';
  let decimal = 0;
  for (let index = 0; index < 32; index++) {
    binary += n & 1;
    n >>= 1;
    decimal = decimal * 2 + Number(binary[binary.length - 1]);
  }
  return decimal;
}

console.log(reverseBits(43261596)); // 964176192
console.log(reverseBits(8)); // 
