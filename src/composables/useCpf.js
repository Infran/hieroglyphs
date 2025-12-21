
export function useCpf() {
    const calculateDigit = (cpf, weights) => {
        const sum = cpf.split('').reduce((acc, digit, i) => acc + parseInt(digit) * weights[i], 0);
        const remainder = sum % 11;
        return remainder < 2 ? 0 : 11 - remainder;
    };

    const validateCpf = (cpf) => {
        const cleanCpf = cpf.replace(/\D/g, "");
        if (cleanCpf.length !== 11 || /^(\d)\1+$/.test(cleanCpf)) {
            return false;
        }

        const base = cleanCpf.substring(0, 9);
        const firstDigit = calculateDigit(base, [10, 9, 8, 7, 6, 5, 4, 3, 2]);
        if (firstDigit !== parseInt(cleanCpf.charAt(9))) {
            return false;
        }

        const baseWithFirstDigit = base + firstDigit;
        const secondDigit = calculateDigit(baseWithFirstDigit, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
        if (secondDigit !== parseInt(cleanCpf.charAt(10))) {
            return false;
        }

        return true;
    };

    const calculateCpfVerifyingDigits = (partialCpf) => {
        const cleanCpf = partialCpf.replace(/\D/g, "");
        if (cleanCpf.length !== 9) {
            return null;
        }

        const firstDigit = calculateDigit(cleanCpf, [10, 9, 8, 7, 6, 5, 4, 3, 2]);
        const secondDigit = calculateDigit(cleanCpf + firstDigit, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);

        return `${firstDigit}${secondDigit}`;
    }

    const findMissingBaseDigits = (documentWithPlaceholders) => {
        const cleanDoc = documentWithPlaceholders.replace(/[^0-9_ ]/g, "");
        const baseWithPlaceholders = cleanDoc.substring(0, 9);
        const givenCheckDigits = cleanDoc.substring(9);

        if (givenCheckDigits.length !== 2 || /\D/.test(givenCheckDigits)) {
            return [];
        }

        const placeholderIndices = [];
        for (let i = 0; i < baseWithPlaceholders.length; i++) {
            if (/[_ ]/.test(baseWithPlaceholders[i])) {
                placeholderIndices.push(i);
            }
        }

        if (placeholderIndices.length === 0 || placeholderIndices.length > 3) {
            return [];
        }

        const validBases = [];
        const baseArray = baseWithPlaceholders.split('');

        function findCombinations(index) {
            if (index === placeholderIndices.length) {
                const currentBase = baseArray.join('').replace(/[ _]/g, '');
                if (currentBase.length !== 9) return;
                const calculatedCheckDigits = calculateCpfVerifyingDigits(currentBase);
                if (calculatedCheckDigits === givenCheckDigits) {
                    validBases.push(currentBase + givenCheckDigits);
                }
                return;
            }

            const placeholderIndex = placeholderIndices[index];
            const originalChar = baseArray[placeholderIndex];
            for (let i = 0; i <= 9; i++) {
                baseArray[placeholderIndex] = i.toString();
                findCombinations(index + 1);
                baseArray[placeholderIndex] = originalChar;
            }
        }

        findCombinations(0);
        return validBases;
    };

    return { validateCpf, calculateCpfVerifyingDigits, findMissingBaseDigits };
}
