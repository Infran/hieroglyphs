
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

    const findSingleMissingDigit = (partialCpf) => {
        if (partialCpf.length !== 10) {
            return null;
        }

        for (let i = 0; i <= 10; i++) {
            for (let j = 0; j <= 9; j++) {
                const candidate = partialCpf.slice(0, i) + j + partialCpf.slice(i);
                if (validateCpf(candidate)) {
                    return j.toString();
                }
            }
        }

        return null;
    }

    return { validateCpf, calculateCpfVerifyingDigits, findSingleMissingDigit };
}
