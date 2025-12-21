import { ref, watch, onMounted } from 'vue';

const isBlockMode = ref(false);

export function useInputMode() {

    const updateValue = (value) => {
        isBlockMode.value = value;
        localStorage.setItem('isBlockMode', JSON.stringify(isBlockMode.value));
    };

    onMounted(() => {
        const savedMode = localStorage.getItem('isBlockMode');
        if (savedMode) {
            isBlockMode.value = JSON.parse(savedMode);
        }
    });

    return {
        isBlockMode,
        updateValue,
    };
}
