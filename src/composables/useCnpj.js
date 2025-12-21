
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

    const findSingleMissingDigit = (partialCnpj) => {
        if (partialCnpj.length !== 13) {
            return null;
        }

        for (let i = 0; i <= 13; i++) {
            for (let j = 0; j <= 9; j++) {
                const candidate = partialCnpj.slice(0, i) + j + partialCnpj.slice(i);
                if (validateCnpj(candidate)) {
                    return j.toString();
                }
            }
        }

        return null;
    }

    return { validateCnpj, calculateCnpjVerifyingDigits, findSingleMissingDigit };
}
