document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('resourceName');
    const descInput = document.getElementById('resourceDescription');
    const createBtn = document.getElementById('createButton');

    function validateForm() {
        const nameValue = nameInput.value.trim();
        const descValue = descInput.value.trim();

        // Rules: Name >= 3 chars, Desc >= 10 chars (meaningful data)
        const isNameValid = nameValue.length >= 3;
        const isDescValid = descValue.length >= 10;

        // Visual Feedback for Name
        if (nameInput.value.length > 0) {
            nameInput.classList.toggle('is-valid', isNameValid);
            nameInput.classList.toggle('is-invalid', !isNameValid);
        } else {
            nameInput.classList.remove('is-valid', 'is-invalid');
        }

        // Visual Feedback for Description
        if (descInput.value.length > 0) {
            descInput.classList.toggle('is-valid', isDescValid);
            descInput.classList.toggle('is-invalid', !isDescValid);
        } else {
            descInput.classList.remove('is-valid', 'is-invalid');
        }

        // Enable button only if both are valid
        if (isNameValid && isDescValid) {
            createBtn.disabled = false;
            createBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        } else {
            createBtn.disabled = true;
            createBtn.classList.add('opacity-50', 'cursor-not-allowed');
        }
    }

    nameInput.addEventListener('input', validateForm);
    descInput.addEventListener('input', validateForm);
});
