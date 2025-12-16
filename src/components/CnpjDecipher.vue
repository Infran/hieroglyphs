<template>
    <div class="p-6 bg-surface-container-low rounded-2xl border border-outline">
        <h2 class="text-2xl font-bold mb-6 text-primary">
            {{ $t("cnpjDecipher") }}
        </h2>
        <form @submit.prevent="decipherCnpj" class="space-y-6">
            <div>
                <label
                    for="cnpj"
                    class="block text-sm font-medium text-on-surface-variant mb-2"
                    >{{ $t("cnpjLabel") }}</label
                >
                <div class="mt-1">
                    <input
                        type="text"
                        id="cnpj"
                        v-model="cnpj"
                        v-maska="cnpjMaskOptions"
                        @maska="onMaska"
                        class="w-full px-4 py-3 bg-surface border border-outline rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="00.000.000/0000-00"
                    />
                </div>
            </div>
            <button
                type="submit"
                class="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-full shadow-sm text-sm font-medium text-on-primary bg-primary hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
                <span class="material-symbols-outlined mr-2">key</span>
                {{ $t("decipher") }}
            </button>
        </form>
        <div v-if="result" class="mt-6 p-4 rounded-xl" :class="resultClass">
            <p class="font-medium text-center">{{ result }}</p>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { vMaska } from "maska/vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const cnpj = ref("");
const unmaskedCnpj = ref("");
const result = ref("");
const resultClass = ref("");

const onMaska = (event) => {
    unmaskedCnpj.value = event.detail.unmasked;
};

const cnpjMaskOptions = reactive({
    mask: "??.???.???/????-??",
    tokens: {
        "?": { pattern: /[0-9 ]/ },
    },
});

const validateCnpj = (cnpj) => {
    const cleanCnpj = cnpj.replace(/\D/g, "");
    if (cleanCnpj.length !== 14 || /^(\d)\1+$/.test(cleanCnpj)) {
        return false;
    }

    let length = cleanCnpj.length - 2;
    let numbers = cleanCnpj.substring(0, length);
    const digits = cleanCnpj.substring(length);
    let sum = 0;
    let pos = length - 7;

    for (let i = length; i >= 1; i--) {
        sum += numbers.charAt(length - i) * pos--;
        if (pos < 2) {
            pos = 9;
        }
    }

    let validation = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (validation !== parseInt(digits.charAt(0))) {
        return false;
    }

    length += 1;
    numbers = cleanCnpj.substring(0, length);
    sum = 0;
    pos = length - 7;

    for (let i = length; i >= 1; i--) {
        sum += numbers.charAt(length - i) * pos--;
        if (pos < 2) {
            pos = 9;
        }
    }

    validation = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (validation !== parseInt(digits.charAt(1))) {
        return false;
    }

    return true;
};

const decipherCnpj = () => {
    const digits = unmaskedCnpj.value.replace(/[^0-9]/g, "");
    if (digits.length !== 13) {
        result.value = t("invalidCnpjLength");
        resultClass.value = "bg-error-container text-on-error-container";
        return;
    }

    let missingDigit = -1;
    let found = false;

    for (let pos = 0; pos <= 13; pos++) {
        for (let digit = 0; digit <= 9; digit++) {
            const tempCnpjArray = digits.split("");
            tempCnpjArray.splice(pos, 0, digit.toString());
            const tempCnpj = tempCnpjArray.join("");
            if (validateCnpj(tempCnpj)) {
                missingDigit = digit;
                found = true;
                break;
            }
        }
        if (found) break;
    }

    if (missingDigit !== -1) {
        result.value = t("missingDigitIs", { missingDigit });
        resultClass.value = "bg-primary-container text-on-primary-container";
    } else {
        result.value = t("couldNotDetermineMissingDigitCnpj");
        resultClass.value = "bg-error-container text-on-error-container";
    }
};
</script>
