document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('resourceForm');

    if (form) {
        form.addEventListener('submit', async (event) => {
            // Prevent default if we want to handle via fetch or just clean data first
            // The instruction says "does not send invalid payloads"
            
            const name = document.getElementById('resourceName').value.trim();
            const desc = document.getElementById('resourceDescription').value.trim();

            if (name.length < 3 || desc.length < 10) {
                event.preventDefault();
                alert("Please correct the errors before submitting.");
                return;
            }

            // Cleanup: ensure the actual inputs being sent are trimmed
            document.getElementById('resourceName').value = name;
            document.getElementById('resourceDescription').value = desc;

            console.log("Form validated and cleaned. Submitting meaningful data...");
        });
    }
});
