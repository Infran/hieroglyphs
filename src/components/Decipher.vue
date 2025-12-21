<template>
    <div class="p-6 bg-surface-container-low rounded-2xl border border-outline m-2">
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-primary">
                {{ title }}
            </h2>
            <div class="flex items-center border border-outline rounded-full p-1">
                <label class="relative flex-1 text-center cursor-pointer">
                    <input type="radio" v-model="inputMode" value="mask" class="sr-only" />
                    <span
                        class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                        :class="{ 'bg-secondary-container text-on-secondary-container': inputMode === 'mask' }"
                    >
                        <span class="material-symbols-outlined mr-2">edit_note</span>
                        {{ $t('mask') }}
                    </span>
                </label>
                <label class="relative flex-1 text-center cursor-pointer">
                    <input type="radio" v-model="inputMode" value="blocks" class="sr-only" />
                    <span
                        class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                        :class="{ 'bg-secondary-container text-on-secondary-container': inputMode === 'blocks' }"
                    >
                        <span class="material-symbols-outlined mr-2">grid_view</span>
                        {{ $t('blocks') }}
                    </span>
                </label>
            </div>
        </div>
        <div class="max-w-md mx-auto">
            <form @submit.prevent="decipher" class="space-y-6">
                <div>
                    <label
                        :for="docType"
                        class="block text-sm font-medium text-on-surface-variant mb-2"
                        >{{ label }}</label
                    >
                    <div class="mt-1">
                        <input
                            v-if="!isBlockMode"
                            type="text"
                            :id="docType"
                            v-model="document"
                            v-maskito="maskitoOptions"
                            class="w-full h-11 px-4 bg-surface-container border-b-4 border-outline rounded-t-md focus:outline-none focus:border-primary transition-colors font-mono"
                        />
                        <BlockInput
                            v-else
                            :numBlocks="fullLength"
                            :docType="docType"
                            v-model="unmaskedDocument"
                            @update:modelValue="onBlockUpdate"
                            class="w-full"
                        />
                    </div>
                </div>
            <div class="flex space-x-4">
                <button
                    type="submit"
                    class="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-full shadow-sm text-sm font-medium text-on-primary bg-primary hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                    <span class="material-symbols-outlined mr-2">key</span>
                    {{ $t("decipher") }}
                </button>
                <button
                    type="button"
                    @click="clear"
                    class="w-full flex justify-center items-center py-3 px-6 border border-outline rounded-full shadow-sm text-sm font-medium text-on-surface-variant bg-surface-container hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                    <span class="material-symbols-outlined mr-2">clear</span>
                    {{ $t("clear") }}
                </button>
            </div>
        </form>
        </div>
    </div>
    <div v-if="result" class="p-6 bg-surface-container-low rounded-2xl border border-outline m-2">
        <div class="mt-6 p-4 rounded-xl" :class="resultClass">
            <div v-if="isResultArray && result.length > 0">
                <h3 class="font-bold text-center mb-2">{{ t('foundSolutions', { count: result.length }) }}</h3>
                <ul class="max-h-48 overflow-y-auto space-y-2">
                    <li v-for="solution in result" :key="solution" class="p-2 bg-surface rounded-md flex justify-between items-center">
                        <span>{{ solution }}</span>
                        <button @click="copyToClipboard(solution)" class="ml-4 p-2 rounded-full hover:bg-on-surface/10">
                            <span class="material-symbols-outlined text-sm">{{ copied ? 'check' : 'content_copy' }}</span>
                        </button>
                    </li>
                </ul>
            </div>
            <div v-else class="flex items-center justify-between">
                <p class="font-medium text-center grow">{{ result }}</p>
                <button v-if="fullDocumentNumber" @click="copyToClipboard()" class="ml-4 p-2 rounded-full hover:bg-on-surface/10">
                    <span class="material-symbols-outlined">{{ copied ? 'check' : 'content_copy' }}</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useInputMode } from "../composables/useInputMode";
import { useI18n } from "vue-i18n";
import BlockInput from "./BlockInput.vue";
import { maskitoWithPlaceholder } from "@maskito/kit";

const { isBlockMode, updateValue } = useInputMode();

const props = defineProps({
    title: String,
    label: String,
    docType: String,
    initialValue: String,
    maskOptions: String,
    validateFn: Function,
    calculateFn: Function,
    findMissingBaseDigitsFn: Function,
    fullLength: Number,
    baseLength: Number,
});

const { t } = useI18n();
const document = ref(props.initialValue);
const unmaskedDocument = ref(props.initialValue);
const result = ref(null);
const resultClass = ref("");
const fullDocumentNumber = ref("");
const copied = ref(false);

const maskitoOptions = computed(() => {
    const mask = props.maskOptions.split('').map(char => {
        if (char === '#') {
            return /\d|\s|_/;
        }
        return char;
    });

    const placeholder = props.maskOptions.replace(/#/g, '_');
    const placeholderOptions = maskitoWithPlaceholder({ placeholder });

    return {
        mask: mask,
        overwriteMode: 'replace',
        preprocessors: [
            ...placeholderOptions.preprocessors,
            ({ elementState, data }, actionType) => {
                if (actionType === 'insert' && data.length === 1 && /\d/.test(data)) {
                    const { value, selection } = elementState;
                    const [from, to] = selection;
                    if (from === to && (value[from] === ' ' || value[from] === '_')) {
                        return {
                            data,
                            elementState: {
                                selection: [from, from + 1],
                                value,
                            },
                        };
                    }
                }
                return { elementState, data };
            },
        ],
        plugins: placeholderOptions.plugins,
    };
});

const isResultArray = computed(() => Array.isArray(result.value));

const inputMode = computed({
  get: () => isBlockMode.value ? 'blocks' : 'mask',
  set: (val) => {
    updateValue(val === 'blocks');
  }
});

const onBlockUpdate = (value) => {
    unmaskedDocument.value = value;
    document.value = value;
}

watch(document, (newValue) => {
    unmaskedDocument.value = newValue.replace(/[^0-9 _]/g, "");
    result.value = null;
    fullDocumentNumber.value = "";
    copied.value = false;
});

const decipher = () => {
    const rawValue = document.value;
    // Treat space as a placeholder, remove all other non-digit characters except space
    const significantChars = rawValue.replace(/[^0-9 _]/g, "");

    const baseChars = significantChars.slice(0, props.baseLength);
    const checkChars = significantChars.slice(props.baseLength);

    const basePlaceholders = (baseChars.match(/[ _]/g) || []).length;
    const checkPlaceholders = (checkChars.match(/[ _]/g) || []).length;
    const cleanDigits = significantChars.replace(/[ _]/g, "");

    fullDocumentNumber.value = "";
    result.value = null;

    // Mode 1: Find Missing Base Digits
    if (basePlaceholders > 0 && basePlaceholders <= 3 && checkPlaceholders === 0) {
        const solutions = props.findMissingBaseDigitsFn(significantChars);
        if (solutions && solutions.length > 0) {
            result.value = solutions;
            resultClass.value = "bg-primary-container text-on-primary-container";
        } else {
            result.value = t('noSolutionsFound');
            resultClass.value = "bg-error-container text-on-error-container";
        }
    // Mode 2: Find Missing Check Digits
    } else if (basePlaceholders === 0 && checkPlaceholders > 0) {
        const base = cleanDigits.slice(0, props.baseLength);
        const missingDigits = props.calculateFn(base);
        if (missingDigits) {
            fullDocumentNumber.value = base + missingDigits;
            result.value = t("missingDigitsAre", { missingDigits });
            resultClass.value = "bg-primary-container text-on-primary-container";
        } else {
            result.value = t(`couldNotDetermineMissingDigit${props.docType.charAt(0).toUpperCase() + props.docType.slice(1)}`);
            resultClass.value = "bg-error-container text-on-error-container";
        }
    // Mode 3: Validate Full Document
    } else if (basePlaceholders === 0 && checkPlaceholders === 0 && cleanDigits.length === props.fullLength) {
        if (props.validateFn(cleanDigits)) {
            fullDocumentNumber.value = cleanDigits;
            result.value = t(`${props.docType}AlreadyValid`);
            resultClass.value = "bg-primary-container text-on-primary-container";
        } else {
            result.value = t(`invalid${props.docType.charAt(0).toUpperCase() + props.docType.slice(1)}`);
            resultClass.value = "bg-error-container text-on-error-container";
        }
    // Error Cases
    } else {
        if (basePlaceholders > 0 && checkPlaceholders > 0) {
            result.value = t('errorMixedPlaceholders');
        } else if (basePlaceholders > 3) {
            result.value = t('errorTooManyPlaceholders');
        } else {
            result.value = t(`invalid${props.docType.charAt(0).toUpperCase() + props.docType.slice(1)}Length`);
        }
        resultClass.value = "bg-error-container text-on-error-container";
    }
};

const clear = () => {
    document.value = props.initialValue;
    unmaskedDocument.value = props.initialValue;
    result.value = null;
    fullDocumentNumber.value = "";
    copied.value = false;
};

const copyToClipboard = (textToCopy) => {
    const text = textToCopy || fullDocumentNumber.value;
    if (text) {
        navigator.clipboard.writeText(text.replace(/\D/g, "")).then(() => {
            copied.value = true;
            setTimeout(() => {
                copied.value = false;
            }, 2000);
        });
    }
};
</script>
