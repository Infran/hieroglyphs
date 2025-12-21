
export function useCnpj() {
    const calculateDigit = (cnpj, weights) => {
        const sum = cnpj.split('').reduce((acc, digit, i) => acc + parseInt(digit) * weights[i], 0);
        const remainder = sum % 11;
        return remainder < 2 ? 0 : 11 - remainder;
    };

    const validateCnpj = (cnpj) => {
        const cleanCnpj = cnpj.replace(/\D/g, "");
        if (cleanCnpj.length !== 14 || /^(\d)\1+$/.test(cleanCnpj)) {
            return false;
        }

        const base = cleanCnpj.substring(0, 12);
        const firstDigit = calculateDigit(base, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
        if (firstDigit !== parseInt(cleanCnpj.charAt(12))) {
            return false;
        }

        const baseWithFirstDigit = base + firstDigit;
        const secondDigit = calculateDigit(baseWithFirstDigit, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
        if (secondDigit !== parseInt(cleanCnpj.charAt(13))) {
            return false;
        }

        return true;
    };

    const calculateCnpjVerifyingDigits = (partialCnpj) => {
        const cleanCnpj = partialCnpj.replace(/\D/g, "");
        if (cleanCnpj.length !== 12) {
            return null;
        }

        const firstDigit = calculateDigit(cleanCnpj, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
        const secondDigit = calculateDigit(cleanCnpj + firstDigit, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);

        return `${firstDigit}${secondDigit}`;
    }

    const findMissingBaseDigits = (documentWithPlaceholders) => {
        const cleanDoc = documentWithPlaceholders.replace(/[^0-9_ ]/g, "");
        const baseWithPlaceholders = cleanDoc.substring(0, 12);
        const givenCheckDigits = cleanDoc.substring(12);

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
                if (currentBase.length !== 12) return;
                const calculatedCheckDigits = calculateCnpjVerifyingDigits(currentBase);
                if (calculatedCheckDigits === givenCheckDigits) {
                    validBases.push(currentBase + givenCheckDigits);
                }
                return;
            }

            const placeholderIndex = placeholderIndices[index];
            for (let i = 0; i <= 9; i++) {
                baseArray[placeholderIndex] = i.toString();
                findCombinations(index + 1);
            }
        }

        findCombinations(0);
        return validBases;
    };

    return { validateCnpj, calculateCnpjVerifyingDigits, findMissingBaseDigits };
}
